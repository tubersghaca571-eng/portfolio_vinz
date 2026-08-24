import { Router } from 'express';
import { prisma } from '@portfolio/shared';
import { validate } from '../middleware/validate';
import { createContactMessageSchema } from '@portfolio/shared';
import { AppError } from '../utils/AppError';
import { sendContactEmail } from '../services/email';
import { z } from 'zod';

const router = Router();

router.post('/', validate(createContactMessageSchema), async (req, res, next) => {
  try {
    const message = await prisma.contactMessage.create({ data: req.body });

    await sendContactEmail(message).catch(err => {
      console.error('Failed to send contact email:', err);
    });

    res.status(201).json({ message });
  } catch (error) {
    next(error);
  }
});

const adminQuerySchema = z.object({
  read: z.coerce.boolean().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(50).default(20),
});

router.get('/', validate(adminQuerySchema), async (req, res, next) => {
  try {
    const { read, page, limit } = req.query as any;
    const where = read !== undefined ? { read } : {};

    const [messages, total] = await Promise.all([
      prisma.contactMessage.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.contactMessage.count({ where }),
    ]);

    res.json({
      messages,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/read', async (req, res, next) => {
  try {
    const message = await prisma.contactMessage.update({
      where: { id: req.params.id },
      data: { read: true },
    });
    res.json({ message });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.contactMessage.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export { router as contactRoutes };