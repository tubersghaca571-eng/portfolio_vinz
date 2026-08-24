'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Smartphone, Monitor, Server, Package, MoreHorizontal } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { Project, ProjectCategory } from '@portfolio/shared';

const categoryIcons: Record<ProjectCategory, typeof Code> = {
  WEB: Monitor,
  MOBILE: Smartphone,
  DESKTOP: Monitor,
  API: Server,
  LIBRARY: Package,
  OTHER: MoreHorizontal,
};

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const CategoryIcon = categoryIcons[project.category];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <Card hover padding="none" className="overflow-hidden flex flex-col h-full">
        {project.thumbnail && (
          <Link href={`/projects/${project.slug}`} className="relative aspect-video overflow-hidden">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>
        )}

        <div className="flex-1 p-6 flex flex-col">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex items-center gap-2">
              <CategoryIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
              <Badge variant="outline" size="sm">{project.category}</Badge>
            </div>
            {featured && (
              <Badge variant="primary" size="sm">Featured</Badge>
            )}
          </div>

          <Link href={`/projects/${project.slug}`}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
              {project.title}
            </h3>
          </Link>

          <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-1 line-clamp-3">
            {project.shortDesc}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="default" size="sm">{tech}</Badge>
            ))}
            {project.techStack.length > 5 && (
              <Badge variant="outline" size="sm">+{project.techStack.length - 5} more</Badge>
            )}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                Live
              </Link>
            )}
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors"
              >
                <Github className="h-4 w-4" />
                Code
              </Link>
            )}
          </div>
        </div>
      </Card>
    </motion.article>
  );
}