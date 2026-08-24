import { z } from 'zod';

export const projectSchema = z.object({
  id: z.string().cuid(),
  slug: z.string().min(1),
  title: z.string().min(1).max(100),
  description: z.string().min(1),
  shortDesc: z.string().min(1).max(300),
  thumbnail: z.string().url().nullable().optional(),
  images: z.array(z.string().url()).default([]),
  techStack: z.array(z.string()).default([]),
  category: z.enum(['WEB', 'MOBILE', 'DESKTOP', 'API', 'LIBRARY', 'OTHER']),
  liveUrl: z.string().url().nullable().optional(),
  repoUrl: z.string().url().nullable().optional(),
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createProjectSchema = projectSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const updateProjectSchema = createProjectSchema.partial();

export const postSchema = z.object({
  id: z.string().cuid(),
  slug: z.string().min(1),
  title: z.string().min(1).max(200),
  excerpt: z.string().min(1).max(500),
  content: z.string().min(1),
  coverImage: z.string().url().nullable().optional(),
  published: z.boolean().default(false),
  publishedAt: z.date().nullable().optional(),
  authorId: z.string().cuid(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createPostSchema = postSchema.omit({ id: true, createdAt: true, updatedAt: true });
export const updatePostSchema = createPostSchema.partial();

export const tagSchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1).max(50),
  slug: z.string().min(1).max(50),
});

export const contactMessageSchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1).max(100),
  email: z.string().email(),
  subject: z.string().min(1).max(200),
  message: z.string().min(1).max(5000),
  read: z.boolean().default(false),
  createdAt: z.date(),
});

export const createContactMessageSchema = contactMessageSchema.omit({ id: true, read: true, createdAt: true });

export const userSchema = z.object({
  id: z.string().cuid(),
  email: z.string().email(),
  name: z.string().nullable().optional(),
  role: z.enum(['USER', 'ADMIN']),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(1).max(100).optional(),
});

export type Project = z.infer<typeof projectSchema>;
export type CreateProject = z.infer<typeof createProjectSchema>;
export type UpdateProject = z.infer<typeof updateProjectSchema>;

export type Post = z.infer<typeof postSchema>;
export type CreatePost = z.infer<typeof createPostSchema>;
export type UpdatePost = z.infer<typeof updatePostSchema>;

export type Tag = z.infer<typeof tagSchema>;

export type ContactMessage = z.infer<typeof contactMessageSchema>;
export type CreateContactMessage = z.infer<typeof createContactMessageSchema>;

export type User = z.infer<typeof userSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export type ProjectCategory = 'WEB' | 'MOBILE' | 'DESKTOP' | 'API' | 'LIBRARY' | 'OTHER';
export type UserRole = 'USER' | 'ADMIN';

export const projectCategories: { value: ProjectCategory; label: string }[] = [
  { value: 'WEB', label: 'Web' },
  { value: 'MOBILE', label: 'Mobile' },
  { value: 'DESKTOP', label: 'Desktop' },
  { value: 'API', label: 'API/Backend' },
  { value: 'LIBRARY', label: 'Library/Package' },
  { value: 'OTHER', label: 'Other' },
];