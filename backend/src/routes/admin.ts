import { Router } from 'express';
import { prisma } from '@portfolio/shared';
import { requireAdmin } from '../middleware/auth';
import { AppError } from '../utils/AppError';
import { z } from 'zod';

const router = Router();

router.use(requireAdmin);

router.get('/stats', async (_req, res, next) => {
  try {
    const [users, projects, posts, messages] = await Promise.all([
      prisma.user.count(),
      prisma.project.count(),
      prisma.post.count(),
      prisma.contactMessage.count({ where: { read: false } }),
    ]);
    res.json({ stats: { users, projects, posts, unreadMessages: messages } });
  } catch (error) {
    next(error);
  }
});

const userQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(20),
  search: z.string().optional(),
});

router.get('/users', validate(userQuerySchema), async (req, res, next) => {
  try {
    const { page, limit, search } = req.query as any;
    const where = search ? { OR: [{ email: { contains: search, mode: 'insensitive' } }, { name: { contains: search, mode: 'insensitive' } }] } : {};

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        select: { id: true, email: true, name: true, role: true, createdAt: true, _count: { select: { posts: true, sessions: true } } },
      }),
      prisma.user.count({ where }),
    ]);

    res.json({ users, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
  } catch (error) {
    next(error);
  }
});

router.patch('/users/:id/role', async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['USER', 'ADMIN'].includes(role)) {
      throw new AppError('Invalid role', 400);
    }
    const user = await prisma.user.update({ where: { id: req.params.id }, data: { role }, select: { id: true, email: true, name: true, role: true } });
    res.json({ user });
  } catch (error) {
    next(error);
  }
});

router.delete('/users/:id', async (req, res, next) => {
  try {
    await prisma.user.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

router.get('/activity', async (req, res, next) => {
  try {
    const { page = 1, limit = 50 } = req.query;
    const [recentProjects, recentPosts, recentMessages] = await Promise.all([
      prisma.project.findMany({ take: 10, orderBy: { createdAt: 'desc' }, select: { id: true, title: true, createdAt: true } }),
      prisma.post.findMany({ take: 10, orderBy: { createdAt: 'desc' }, select: { id: true, title: true, createdAt: true } }),
      prisma.contactMessage.findMany({ take: 10, orderBy: { createdAt: 'desc' }, select: { id: true, name: true, subject: true, createdAt: true } }),
    ]);

    const activity = [
      ...recentProjects.map((p: any) => ({ type: 'project', ...p })),
      ...recentPosts.map((p: any) => ({ type: 'post', ...p })),
      ...recentMessages.map((m: any) => ({ type: 'message', ...m })),
    ].sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, parseInt(limit as string));

    res.json({ activity });
  } catch (error) {
    next(error);
  }
});

function validate(schema: any) {
  return async (req: any, _res: any, next: any) => {
    try {
      req.query = await schema.parseAsync(req.query);
      next();
    } catch (error) {
      next(error);
    }
  };
}

export { router as adminRoutes };