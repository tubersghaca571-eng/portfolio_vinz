import { Metadata } from 'next';
import { projectsApi } from '@/lib/api';
import { ProjectGrid } from './ProjectGrid';
import { ProjectFilterClient } from './ProjectFilterClient';

export const metadata: Metadata = {
  title: 'Projects | Portfolio',
  description: 'Browse my portfolio of web applications, mobile apps, and software projects.',
};

interface ProjectsPageProps {
  searchParams: Promise<{ category?: string; tech?: string; page?: string }>;
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const category = params.category || 'ALL';
  const tech = params.tech ? params.tech.split(',') : [];
  const page = parseInt(params.page || '1');

  const { projects, pagination } = await projectsApi.list({
    category: category !== 'ALL' ? category : undefined,
    tech: tech.length > 0 ? tech.join(',') : undefined,
    page: page.toString(),
    limit: '12',
  });

  return (
    <div className="container section">
      <div className="mb-12">
        <h1 className="section-title">Projects</h1>
        <p className="section-subtitle">
          A collection of my work spanning web applications, mobile apps, APIs, and open-source libraries.
        </p>
      </div>

      <ProjectFilterClient initialCategory={category as any} initialTech={tech} />
      <ProjectGrid projects={projects} pagination={pagination} currentCategory={category} currentTech={tech} />
    </div>
  );
}