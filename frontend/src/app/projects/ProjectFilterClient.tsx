'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ProjectFilter } from '@/components/projects/ProjectFilter';
import { ProjectCategory } from '@portfolio/shared';

export function ProjectFilterClient({ 
  initialCategory, 
  initialTech 
}: { 
  initialCategory?: ProjectCategory | 'ALL';
  initialTech?: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [category, setCategory] = useState<ProjectCategory | 'ALL'>(initialCategory || 'ALL');
  const [tech, setTech] = useState<string[]>(initialTech || []);

  useEffect(() => {
    const cat = searchParams.get('category');
    const techParam = searchParams.get('tech');
    if (cat) setCategory(cat as ProjectCategory | 'ALL');
    if (techParam) setTech(techParam.split(',').filter(Boolean));
  }, [searchParams]);

  const handleFilterChange = (newCategory: ProjectCategory | 'ALL', newTech: string[]) => {
    setCategory(newCategory);
    setTech(newTech);
    
    const params = new URLSearchParams();
    if (newCategory !== 'ALL') params.set('category', newCategory);
    if (newTech.length > 0) params.set('tech', newTech.join(','));
    params.delete('page');
    
    router.push(`/projects?${params.toString()}`, { scroll: false });
  };

  return <ProjectFilter onFilterChange={handleFilterChange} initialCategory={category} />;
}