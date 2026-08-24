'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Tag as TagIcon, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { postsApi, adminApi } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import toast from 'react-hot-toast';

interface Tag {
  id: string;
  name: string;
  slug: string;
}

export default function NewPostPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    published: false,
    tags: [] as string[],
  });
  const [newTag, setNewTag] = useState('');
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [showTagSelector, setShowTagSelector] = useState(false);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const { tags } = await postsApi.tags();
        setAvailableTags(tags);
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      }
    };
    fetchTags();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.slug || !formData.excerpt || !formData.content) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      await postsApi.create({
        ...formData,
        tags: formData.tags,
      });
      toast.success('Post created successfully');
      router.push('/admin/posts');
      router.refresh();
    } catch (error: any) {
      if (error.status === 409) {
        toast.error('A post with this slug already exists');
      } else {
        toast.error('Failed to create post');
      }
    } finally {
      setSaving(false);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, title: value, slug: prev.slug || generateSlug(value) }));
  };

  const addTag = (tagId: string) => {
    if (!formData.tags.includes(tagId)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tagId] }));
      setShowTagSelector(false);
    }
  };

  const removeTag = (tagId: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tagId) }));
  };

  const createNewTag = async () => {
    if (!newTag.trim()) return;
    try {
      // In a real app, you'd call an API to create the tag
      // For now, we'll simulate it
      const slug = newTag.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const newTagObj = { id: `temp-${Date.now()}`, name: newTag.trim(), slug };
      setAvailableTags(prev => [...prev, newTagObj]);
      addTag(newTagObj.id);
      setNewTag('');
    } catch (error) {
      toast.error('Failed to create tag');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-4"
      >
        <Link href="/admin/posts">
          <Button variant="ghost" size="sm" className="gap-1">
            <ArrowLeft className="h-4 w-4" />
            Back to Posts
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">New Post</h1>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Basic Information</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="Title *"
              placeholder="Getting Started with Next.js 14"
              value={formData.title}
              onChange={handleTitleChange}
              required
            />
            <Input
              label="Slug *"
              placeholder="getting-started-nextjs-14"
              value={formData.slug}
              onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              required
              helperText="Auto-generated from title, used in URLs"
            />
          </div>

          <div className="mt-6 flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Publish immediately</span>
            </label>
          </div>
        </Card>

        <Card padding="lg">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Content</h2>
          
          <Input
            label="Cover Image URL"
            placeholder="https://example.com/cover.jpg"
            value={formData.coverImage}
            onChange={(e) => setFormData(prev => ({ ...prev, coverImage: e.target.value }))}
            helperText="Optional: featured image for the post"
          />

          <Textarea
            label="Excerpt *"
            placeholder="A brief summary for post cards and SEO (max 500 chars)"
            value={formData.excerpt}
            onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
            rows={3}
            required
            helperText={`${formData.excerpt.length}/500 characters`}
          />

          <Textarea
            label="Content *"
            placeholder="Write your post content in Markdown..."
            value={formData.content}
            onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
            rows={20}
            required
            helperText="Supports Markdown syntax"
          />
        </Card>

        <Card padding="lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Tags</h2>
            <Button variant="outline" size="sm" onClick={() => setShowTagSelector(!showTagSelector)} className="gap-1">
              <TagIcon className="h-4 w-4" />
              {showTagSelector ? 'Hide' : 'Select'} Tags
            </Button>
          </div>

          {showTagSelector && (
            <div className="mb-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex gap-2 mb-3">
                <Input
                  placeholder="Search or create new tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), createNewTag())}
                  className="flex-1"
                />
                <Button variant="secondary" size="sm" onClick={createNewTag} className="gap-1">
                  <Plus className="h-3 w-3" />
                  Create
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableTags
                  .filter(t => !formData.tags.includes(t.id))
                  .map(tag => (
                    <button
                      key={tag.id}
                      onClick={() => addTag(tag.id)}
                      className="px-3 py-1 text-sm rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                    >
                      {tag.name}
                    </button>
                  ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {formData.tags.map(tagId => {
              const tag = availableTags.find(t => t.id === tagId);
              return tag ? (
                <Badge key={tagId} variant="default" className="gap-1">
                  {tag.name}
                  <button type="button" onClick={() => removeTag(tagId)}>
                    <Trash2 className="h-3 w-3" />
                  </button>
                </Badge>
              ) : null;
            })}
          </div>
        </Card>

        <div className="flex justify-end gap-4">
          <Link href="/admin/posts">
            <Button type="button" variant="outline">Cancel</Button>
          </Link>
          <Button type="submit" loading={saving} className="gap-2">
            <Save className="h-4 w-4" />
            Create Post
          </Button>
        </div>
      </form>
    </div>
  );
}