'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Trash2, Plus } from 'lucide-react';
import Link from 'next/link';
import { projectsApi } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { Project, ProjectCategory } from '@portfolio/shared';
import toast from 'react-hot-toast';

const categories: ProjectCategory[] = ['WEB', 'MOBILE', 'DESKTOP', 'API', 'LIBRARY', 'OTHER'];

export default function EditProjectPage() {
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    slug: '',
    description: '',
    shortDesc: '',
    thumbnail: '',
    images: [] as string[],
    techStack: [] as string[],
    category: 'WEB' as ProjectCategory,
    liveUrl: '',
    repoUrl: '',
    featured: false,
    order: 0,
  });
  const [newTech, setNewTech] = useState('');
  const [newImage, setNewImage] = useState('');

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { project } = await projectsApi.get(projectId);
        setFormData(project);
      } catch (error) {
        toast.error('Failed to load project');
        router.push('/admin/projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [projectId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.slug || !formData.description || !formData.shortDesc) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      await projectsApi.update(projectId, formData);
      toast.success('Project updated successfully');
      router.push('/admin/projects');
      router.refresh();
    } catch (error: any) {
      if (error.status === 409) {
        toast.error('A project with this slug already exists');
      } else {
        toast.error('Failed to update project');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this project? This action cannot be undone.')) return;
    try {
      await projectsApi.delete(projectId);
      toast.success('Project deleted');
      router.push('/admin/projects');
      router.refresh();
    } catch (error) {
      toast.error('Failed to delete project');
    }
  };

  const addTech = () => {
    if (newTech.trim() && !formData.techStack?.includes(newTech.trim())) {
      setFormData(prev => ({ ...prev, techStack: [...(prev.techStack || []), newTech.trim()] }));
      setNewTech('');
    }
  };

  const removeTech = (tech: string) => {
    setFormData(prev => ({ ...prev, techStack: (prev.techStack || []).filter(t => t !== tech) }));
  };

  const addImage = () => {
    if (newImage.trim() && !formData.images?.includes(newImage.trim())) {
      setFormData(prev => ({ ...prev, images: [...(prev.images || []), newImage.trim()] }));
      setNewImage('');
    }
  };

  const removeImage = (image: string) => {
    setFormData(prev => ({ ...prev, images: (prev.images || []).filter(i => i !== image) }));
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded" />
        {[1, 2, 3, 4].map(i => (
          <Card key={i} padding="lg">
            <div className="h-4 w-1/4 bg-slate-200 dark:bg-slate-700 rounded mb-4" />
            <div className="h-16 bg-slate-200 dark:bg-slate-700 rounded" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <Link href="/admin/projects">
            <Button variant="ghost" size="sm" className="gap-1">
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Edit Project</h1>
        </div>
        <Button variant="outline" onClick={handleDelete} className="gap-2 text-red-600 dark:text-red-400 border-red-300 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/20">
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Basic Information</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Title *"
              placeholder="My Awesome Project"
              value={formData.title || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
            <Input
              label="Slug *"
              placeholder="my-awesome-project"
              value={formData.slug || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              required
              helperText="Used in URLs, must be unique"
            />
          </div>

          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <select
              value={formData.category || 'WEB'}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as ProjectCategory }))}
              className="input"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <Input
              label="Order"
              type="number"
              value={formData.order || 0}
              onChange={(e) => setFormData(prev => ({ ...prev, order: parseInt(e.target.value) || 0 }))}
            />
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured || false}
                  onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                  className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Featured</span>
              </label>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Descriptions</h2>
          
          <Textarea
            label="Short Description *"
            placeholder="A brief summary for project cards (max 300 chars)"
            value={formData.shortDesc || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, shortDesc: e.target.value }))}
            rows={3}
            required
            helperText={`${formData.shortDesc?.length || 0}/300 characters`}
          />

          <Textarea
            label="Full Description *"
            placeholder="Detailed project description with markdown support..."
            value={formData.description || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            rows={10}
            required
          />
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Media</h2>
          
          <Input
            label="Thumbnail URL"
            placeholder="https://example.com/thumbnail.jpg"
            value={formData.thumbnail || ''}
            onChange={(e) => setFormData(prev => ({ ...prev, thumbnail: e.target.value }))}
            helperText="Main image for project cards (16:9 recommended)"
          />

          <div className="mt-6">
            <label className="label">Additional Images</label>
            <div className="flex gap-2 mb-3">
              <Input
                placeholder="https://example.com/image.jpg"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                className="flex-1"
              />
              <Button type="button" variant="secondary" onClick={addImage} className="gap-1">
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
            {formData.images?.length && (
              <div className="flex flex-wrap gap-2">
                {formData.images.map((img, idx) => (
                  <Badge key={idx} variant="outline" className="gap-1">
                    <img src={img} alt="" className="h-4 w-8 rounded object-cover" />
                    <button type="button" onClick={() => removeImage(img)} className="ml-1">
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Technology Stack</h2>
          
          <div className="flex gap-2 mb-3">
            <Input
              placeholder="Add technology (e.g., React, Node.js)"
              value={newTech}
              onChange={(e) => setNewTech(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
              className="flex-1"
            />
            <Button type="button" variant="secondary" onClick={addTech} className="gap-1">
              <Plus className="h-4 w-4" />
              Add
            </Button>
          </div>
          
          {formData.techStack?.length && (
            <div className="flex flex-wrap gap-2">
              {formData.techStack.map((tech, idx) => (
                <Badge key={idx} variant="default" className="gap-1">
                  {tech}
                  <button type="button" onClick={() => removeTech(tech)}>
                    <Trash2 className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Links</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Live URL"
              placeholder="https://myproject.com"
              value={formData.liveUrl || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, liveUrl: e.target.value }))}
            />
            <Input
              label="Repository URL"
              placeholder="https://github.com/user/repo"
              value={formData.repoUrl || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, repoUrl: e.target.value }))}
            />
          </div>
        </Card>

        <div className="flex justify-end gap-4">
          <Link href="/admin/projects">
            <Button type="button" variant="outline">Cancel</Button>
          </Link>
          <Button type="submit" loading={saving} className="gap-2">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}