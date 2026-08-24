import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectsApi } from '@/lib/api';
import { ProjectDetail } from './ProjectDetail';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { project } = await projectsApi.get(slug);
    return {
      title: `${project.title} | Portfolio`,
      description: project.shortDesc,
      openGraph: {
        title: project.title,
        description: project.shortDesc,
        images: project.thumbnail ? [project.thumbnail] : [],
      },
    };
  } catch {
    return { title: 'Project Not Found | Portfolio' };
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  try {
    const { project } = await projectsApi.get(slug);
    return <ProjectDetail project={project} />;
  } catch {
    notFound();
  }
}