import { Router } from 'express';
import { prisma } from '@portfolio/shared';
import { validate } from '../middleware/validate';
import { createPostSchema, updatePostSchema } from '@portfolio/shared';
import { AppError } from '../utils/AppError';
import { z } from 'zod';

const router = Router();

const querySchema = z.object({
  published: z.coerce.boolean().optional(),
  tag: z.string().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(10),
  sortBy: z.enum(['createdAt', 'updatedAt', 'title', 'publishedAt']).default('publishedAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

router.get('/', validate(querySchema), async (req, res, next) => {
  try {
    const { published, tag, search, page, limit, sortBy, sortOrder } = req.query as any;

    const where: any = {};
    if (published !== undefined) where.published = published;
    if (tag) where.tags = { some: { tag: { slug: tag } } };
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    const [posts, total] = await Promise.all([
      prisma.post.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          author: { select: { id: true, name: true, email: true } },
          tags: { include: { tag: true } },
        },
      }),
      prisma.post.count({ where }),
    ]);

    res.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/tags', async (_req, res, next) => {
  try {
    const tags = await prisma.tag.findMany({
      include: { _count: { select: { posts: true } } },
      orderBy: { name: 'asc' },
    });
    res.json({ tags });
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const post = await prisma.post.findUnique({
      where: { slug: req.params.slug },
      include: {
        author: { select: { id: true, name: true, email: true } },
        tags: { include: { tag: true } },
      },
    });
    if (!post) {
      throw new AppError('Post not found', 404);
    }
    res.json({ post });
  } catch (error) {
    next(error);
  }
});

router.post('/', validate(createPostSchema), async (req, res, next) => {
  try {
    const { tags, ...data } = req.body;
    const post = await prisma.post.create({
      data: {
        ...data,
        publishedAt: data.published ? new Date() : null,
        tags: tags ? { create: tags.map((tagId: string) => ({ tagId })) } : undefined,
      },
      include: { tags: { include: { tag: true } } },
    });
    res.status(201).json({ post });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', validate(updatePostSchema), async (req, res, next) => {
  try {
    const { tags, ...data } = req.body;
    const post = await prisma.post.update({
      where: { id: req.params.id },
      data: {
        ...data,
        publishedAt: data.published ? new Date() : null,
        tags: tags ? { deleteMany: {}, create: tags.map((tagId: string) => ({ tagId })) } : undefined,
      },
      include: { tags: { include: { tag: true } } },
    });
    res.json({ post });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.post.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export { router as postRoutes };