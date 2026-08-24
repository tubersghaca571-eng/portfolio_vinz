import { PrismaClient, ProjectCategory, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const passwordHash = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@portfolio.local' },
    update: {},
    create: {
      email: 'admin@portfolio.local',
      passwordHash,
      name: 'Admin User',
      role: Role.ADMIN,
    },
  });
  console.log('✅ Created admin user:', admin.email);

  // Create demo user
  const demoPassword = await bcrypt.hash('demo123', 12);
  
  const demo = await prisma.user.upsert({
    where: { email: 'demo@portfolio.local' },
    update: {},
    create: {
      email: 'demo@portfolio.local',
      passwordHash: demoPassword,
      name: 'Demo User',
      role: Role.USER,
    },
  });
  console.log('✅ Created demo user:', demo.email);

  // Create tags
  const tagNames = [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL',
    'Tailwind CSS', 'Docker', 'AWS', 'GraphQL', 'REST API',
    'Testing', 'CI/CD', 'WebSockets', 'Authentication',
  ];

  const tags = await Promise.all(
    tagNames.map(name =>
      prisma.tag.upsert({
        where: { slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
        update: {},
        create: {
          name,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        },
      })
    )
  );
  console.log(`✅ Created ${tags.length} tags`);

  // Create sample projects
  const projects = [
    {
      slug: 'ecommerce-platform',
      title: 'E-Commerce Platform',
      description: `A full-featured e-commerce platform built with Next.js 14, TypeScript, and PostgreSQL. 
      
      ## Features
      - User authentication with JWT
      - Product catalog with categories and search
      - Shopping cart and checkout flow
      - Order management dashboard
      - Payment integration with Stripe
      - Admin panel for inventory management
      
      ## Technical Details
      The platform uses a microservices architecture with separate services for authentication, products, orders, and payments. The frontend is built with Next.js App Router for optimal performance and SEO.`,
      shortDesc: 'Full-featured e-commerce platform with cart, checkout, and admin dashboard',
      thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
      images: [
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800',
      ],
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Stripe', 'Tailwind CSS', 'JWT'],
      category: ProjectCategory.WEB,
      liveUrl: 'https://demo-ecommerce.example.com',
      repoUrl: 'https://github.com/example/ecommerce-platform',
      featured: true,
      order: 1,
    },
    {
      slug: 'task-management-app',
      title: 'Task Management App',
      description: `A collaborative task management application with real-time updates.
      
      ## Features
      - Real-time collaboration with WebSockets
      - Kanban boards with drag & drop
      - Team workspaces and project management
      - Due dates, labels, and priorities
      - Comments and mentions
      - File attachments
      
      ## Technical Details
      Built with React, Node.js, and Socket.io for real-time communication. Uses PostgreSQL with Prisma for data persistence.`,
      shortDesc: 'Real-time collaborative task manager with Kanban boards',
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
      images: [
        'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
      ],
      techStack: ['React', 'Node.js', 'Socket.io', 'PostgreSQL', 'Prisma', 'TypeScript', 'Tailwind CSS'],
      category: ProjectCategory.WEB,
      liveUrl: 'https://demo-tasks.example.com',
      repoUrl: 'https://github.com/example/task-manager',
      featured: true,
      order: 2,
    },
    {
      slug: 'weather-api',
      title: 'Weather API Service',
      description: `A high-performance weather data API with caching and rate limiting.
      
      ## Features
      - Current weather and forecasts
      - Geolocation-based queries
      - Historical weather data
      - Redis caching for performance
      - Rate limiting and API keys
      - OpenAPI/Swagger documentation
      
      ## Technical Details
      Built with Fastify for maximum performance. Uses Redis for caching external API responses. Implements proper error handling and logging.`,
      shortDesc: 'High-performance weather API with caching and rate limiting',
      thumbnail: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800',
      images: [
        'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800',
      ],
      techStack: ['Node.js', 'Fastify', 'Redis', 'TypeScript', 'OpenAPI', 'Docker'],
      category: ProjectCategory.API,
      liveUrl: 'https://api.weather.example.com',
      repoUrl: 'https://github.com/example/weather-api',
      featured: true,
      order: 3,
    },
    {
      slug: 'mobile-expense-tracker',
      title: 'Expense Tracker Mobile App',
      description: `A cross-platform mobile app for personal finance management.
      
      ## Features
      - Expense tracking with categories
      - Budget planning and alerts
      - Data visualization with charts
      - Cloud sync across devices
      - Offline support
      - Export to CSV/PDF
      
      ## Technical Details
      Built with React Native and Expo. Uses SQLite for local storage with sync to PostgreSQL backend.`,
      shortDesc: 'Cross-platform expense tracker with budget planning',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      images: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      ],
      techStack: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'PostgreSQL', 'Node.js'],
      category: ProjectCategory.MOBILE,
      liveUrl: null,
      repoUrl: 'https://github.com/example/expense-tracker',
      featured: false,
      order: 4,
    },
    {
      slug: 'ui-component-library',
      title: 'UI Component Library',
      description: `A comprehensive, accessible React component library.
      
      ## Features
      - 50+ accessible components
      - Themeable with CSS variables
      - Dark mode support
      - TypeScript first
      - Tree-shakeable
      - Storybook documentation
      - Unit & integration tests
      
      ## Technical Details
      Built with React, TypeScript, and styled-components. Published to npm with automated releases.`,
      shortDesc: 'Accessible React component library with 50+ components',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
      images: [
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
      ],
      techStack: ['React', 'TypeScript', 'Styled Components', 'Storybook', 'Jest', 'Rollup'],
      category: ProjectCategory.LIBRARY,
      liveUrl: 'https://ui-lib.example.com',
      repoUrl: 'https://github.com/example/ui-library',
      featured: false,
      order: 5,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }
  console.log(`✅ Created ${projects.length} projects`);

  // Create sample blog posts
  const posts = [
    {
      slug: 'getting-started-nextjs-14',
      title: 'Getting Started with Next.js 14 App Router',
      excerpt: 'Learn how to build modern React applications with the new App Router in Next.js 14, including Server Components, Streaming, and Server Actions.',
      content: `# Getting Started with Next.js 14 App Router

Next.js 14 introduces the App Router, a revolutionary way to build React applications. In this guide, we'll explore the key concepts and features.

## Server Components by Default

With the App Router, all components are Server Components by default. This means they render on the server and send HTML to the client, reducing JavaScript bundle size.

\`\`\`tsx
// app/page.tsx - Server Component by default
async function Page() {
  const data = await fetchData();
  return <main>{data}</main>;
}
\`\`\`

## Client Components

When you need interactivity, use the \`"use client"\` directive:

\`\`\`tsx
// app/components/Counter.tsx
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>;
}
\`\`\`

## Streaming with Suspense

Streaming allows you to send parts of the page as they're ready:

\`\`\`tsx
import { Suspense } from "react";
import { SlowComponent } from "./SlowComponent";

export default function Page() {
  return (
    <div>
      <h1>Fast Content</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <SlowComponent />
      </Suspense>
    </div>
  );
}
\`\`\`

## Server Actions

Server Actions let you define functions that run on the server:

\`\`\`tsx
"use server";

export async function createPost(formData: FormData) {
  const title = formData.get("title");
  await db.post.create({ data: { title } });
  revalidatePath("/posts");
}
\`\`\`

## Conclusion

The App Router brings powerful new primitives for building fast, SEO-friendly React applications. Start migrating your pages today!`,
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
      published: true,
      authorId: admin.id,
      tags: { connect: tags.filter(t => ['Next.js', 'React', 'TypeScript'].includes(t.name)).map(t => ({ id: t.id })) },
    },
    {
      slug: 'building-type-safe-apis',
      title: 'Building Type-Safe APIs with tRPC and Prisma',
      excerpt: 'Discover how to create end-to-end type-safe APIs using tRPC, Prisma, and TypeScript for a better developer experience.',
      content: `# Building Type-Safe APIs with tRPC and Prisma

End-to-end type safety is the holy grail of fullstack development. Let's see how tRPC and Prisma make this possible.

## Why Type Safety Matters

Traditional REST APIs require manual synchronization between frontend and backend types. With tRPC, your API schema is your TypeScript types.

## Setting Up tRPC

\`\`\`bash
npm install @trpc/server @trpc/client @trpc/react-query zod
\`\`\`

## Defining Procedures

\`\`\`typescript
// server/routers/post.ts
import { z } from "zod";
import { publicProcedure, router } from "../trpc";

export const postRouter = router({
  list: publicProcedure
    .input(z.object({ limit: z.number().optional() }))
    .query(async ({ input, ctx }) => {
      return ctx.prisma.post.findMany({
        take: input.limit ?? 10,
      });
    }),
  
  create: publicProcedure
    .input(z.object({ title: z.string(), content: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.prisma.post.create({ data: input });
    }),
});
\`\`\`

## Using on the Frontend

\`\`\`typescript
// Automatic type inference!
const posts = trpc.post.list.useQuery({ limit: 5 });
const createPost = trpc.post.create.useMutation();
\`\`\`

## Prisma Integration

tRPC works seamlessly with Prisma for database operations:

\`\`\`typescript
// Context with Prisma
export const createContext = async () => ({
  prisma: new PrismaClient(),
});
\`\`\`

## Benefits

- **No API documentation needed** - Types are the docs
- **Autocomplete everywhere** - Frontend knows backend types
- **Refactoring confidence** - TypeScript catches breaking changes
- **Less boilerplate** - No OpenAPI specs to maintain

## Conclusion

tRPC + Prisma + TypeScript = the ultimate fullstack type safety. Try it in your next project!`,
      coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200',
      published: true,
      authorId: admin.id,
      tags: { connect: tags.filter(t => ['TypeScript', 'Node.js', 'PostgreSQL'].includes(t.name)).map(t => ({ id: t.id })) },
    },
    {
      slug: 'docker-for-developers',
      title: 'Docker Best Practices for Developers',
      excerpt: 'Master Docker with these essential best practices for development and production environments.',
      content: `# Docker Best Practices for Developers

Docker has become essential for modern development. Here are the best practices I've learned.

## Multi-stage Builds

Use multi-stage builds to reduce image size:

\`\`\`dockerfile
# Build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
CMD ["node", "dist/index.js"]
\`\`\`

## .dockerignore

Always use .dockerignore:

\`\`\`
node_modules
.git
*.log
.env
dist
.next
coverage
\`\`\`

## Layer Caching

Order Dockerfile instructions from least to most frequently changing:

\`\`\`dockerfile
# Dependencies change less often
COPY package*.json ./
RUN npm ci

# Source code changes often
COPY . .
\`\`\`

## Environment Variables

Use build args for build-time, env vars for runtime:

\`\`\`dockerfile
ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV
\`\`\`

## Health Checks

Add health checks for container orchestration:

\`\`\`dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1
\`\`\`

## Security

- Run as non-root user
- Scan images for vulnerabilities
- Use minimal base images (alpine)
- Don't expose secrets in images

## Conclusion

Following these practices will give you smaller, faster, and more secure Docker images.`,
      coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1200',
      published: false,
      authorId: admin.id,
      tags: { connect: tags.filter(t => ['Docker', 'CI/CD'].includes(t.name)).map(t => ({ id: t.id })) },
    },
  ];

  for (const post of posts) {
    const { tags: postTags, ...postData } = post;
    await prisma.post.upsert({
      where: { slug: postData.slug },
      update: postData,
      create: postData,
    });
  }
  console.log(`✅ Created ${posts.length} blog posts`);

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });