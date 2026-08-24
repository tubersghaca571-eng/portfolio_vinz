'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowLeft, Code, Smartphone, Monitor, Server, Package, MoreHorizontal, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Project, ProjectCategory } from '@portfolio/shared';

const categoryIcons: Record<ProjectCategory, typeof Code> = {
  WEB: Monitor,
  MOBILE: Smartphone,
  DESKTOP: Monitor,
  API: Server,
  LIBRARY: Package,
  OTHER: MoreHorizontal,
};

interface ProjectDetailProps {
  project: Project;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const CategoryIcon = categoryIcons[project.category];

  return (
    <div className="container section">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {project.thumbnail && (
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
            )}

            {project.images.length > 1 && (
              <div className="grid grid-cols-2 gap-4">
                {project.images.slice(1).map((image, index) => (
                  <div key={index} className="relative aspect-video rounded-lg overflow-hidden">
                    <Image src={image} alt={`${project.title} ${index + 1}`} fill className="object-cover" sizes="50vw" />
                  </div>
                ))}
              </div>
            )}

            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">{project.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 mb-6 text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CategoryIcon className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                  <Badge variant="outline">{project.category}</Badge>
                </span>
                {project.featured && <Badge variant="primary">Featured</Badge>}
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {new Date(project.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                </span>
              </div>

              <p className="text-lg text-slate-700 dark:text-slate-300 mb-8">{project.shortDesc}</p>

              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">About this project</h2>
                  <div className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {project.description}
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Tech Stack</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="default">{tech}</Badge>
                    ))}
                  </div>
                </section>

                {(project.liveUrl || project.repoUrl) && (
                  <section>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Links</h2>
                    <div className="flex flex-wrap gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          <ExternalLink className="h-4 w-4" />
                          View Live
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                        >
                          <Github className="h-4 w-4" />
                          View Code
                        </a>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <Card className="sticky top-24 space-y-6">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Quick Facts</h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">Category</dt>
                    <dd className="font-medium text-slate-900 dark:text-white">{project.category}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">Technologies</dt>
                    <dd className="font-medium text-slate-900 dark:text-white">{project.techStack.length}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">Status</dt>
                    <dd className="font-medium text-slate-900 dark:text-white">{project.featured ? 'Featured' : 'Published'}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">Created</dt>
                    <dd className="font-medium text-slate-900 dark:text-white">{new Date(project.createdAt).toLocaleDateString()}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-600 dark:text-slate-400">Updated</dt>
                    <dd className="font-medium text-slate-900 dark:text-white">{new Date(project.updatedAt).toLocaleDateString()}</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="outline">{tech}</Badge>
                  ))}
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </motion.div>
    </div>
  );
}