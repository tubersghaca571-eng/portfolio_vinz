import { Router } from 'express';
import { prisma } from '@portfolio/shared';
import { validate } from '../middleware/validate';
import { createProjectSchema, updateProjectSchema } from '@portfolio/shared';
import { AppError } from '../utils/AppError';
import { z } from 'zod';

const router = Router();

const querySchema = z.object({
  category: z.enum(['WEB', 'MOBILE', 'DESKTOP', 'API', 'LIBRARY', 'OTHER']).optional(),
  featured: z.coerce.boolean().optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(12),
  sortBy: z.enum(['createdAt', 'updatedAt', 'title', 'order']).default('order'),
  sortOrder: z.enum(['asc', 'desc']).default('asc'),
});

router.get('/', validate(querySchema), async (req, res, next) => {
  try {
    const { category, featured, search, page, limit, sortBy, sortOrder } = req.query as any;

    const where: any = {};
    if (category) where.category = category;
    if (featured !== undefined) where.featured = featured;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { techStack: { hasSome: [search] } },
      ];
    }

    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.project.count({ where }),
    ]);

    res.json({
      projects,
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

router.get('/featured', async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      where: { featured: true },
      orderBy: { order: 'asc' },
      take: 6,
    });
    res.json({ projects });
  } catch (error) {
    next(error);
  }
});

router.get('/categories', async (_req, res, next) => {
  try {
    const categories = await prisma.project.groupBy({
      by: ['category'],
      _count: { category: true },
    });
    res.json({
      categories: categories.map((c: any) => ({
        value: c.category,
        count: c._count.category,
      })),
    });
  } catch (error) {
    next(error);
  }
});

router.get('/tech-stack', async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      select: { techStack: true },
    });
    const allTech = projects.flatMap((p: any) => p.techStack);
    const techCount = allTech.reduce((acc: Record<string, number>, tech: string) => {
      acc[tech] = (acc[tech] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    res.json({ techStack: Object.entries(techCount).sort((a, b) => b[1] - a[1]) });
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req, res, next) => {
  try {
    const project = await prisma.project.findUnique({
      where: { slug: req.params.slug },
    });
    if (!project) {
      throw new AppError('Project not found', 404);
    }
    res.json({ project });
  } catch (error) {
    next(error);
  }
});

router.post('/', validate(createProjectSchema), async (req, res, next) => {
  try {
    const project = await prisma.project.create({ data: req.body });
    res.status(201).json({ project });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', validate(updateProjectSchema), async (req, res, next) => {
  try {
    const project = await prisma.project.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json({ project });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.project.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export { router as projectRoutes };