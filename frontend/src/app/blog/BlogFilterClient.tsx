'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Tag } from '@/components/ui/Badge';
import { Tag as TagIcon, X } from 'lucide-react';

interface TagItem {
  id: string;
  name: string;
  slug: string;
  _count?: { posts: number };
}

interface BlogFilterClientProps {
  tags: TagItem[];
  initialTag?: string;
}

export function BlogFilterClient({ tags, initialTag }: BlogFilterClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedTag, setSelectedTag] = useState<string | null>(initialTag || null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const tag = searchParams.get('tag');
    if (tag) setSelectedTag(tag);
  }, [searchParams]);

  const handleTagChange = (tag: string | null) => {
    setSelectedTag(tag);
    const params = new URLSearchParams();
    if (tag) params.set('tag', tag);
    params.delete('page');
    router.push(`/blog?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="mb-8">
      <div className="relative">
        <Button
          variant="outline"
          className="w-full sm:w-auto justify-between"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
        >
          <span className="flex items-center gap-2">
            <TagIcon className="h-4 w-4" />
            {selectedTag 
              ? tags.find(t => t.slug === selectedTag)?.name || 'Filter by tag'
              : 'All Topics'
            }
          </span>
        </Button>

        {dropdownOpen && (
          <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg py-1 max-h-60 overflow-y-auto">
            <button
              role="option"
              aria-selected={!selectedTag}
              onClick={() => { handleTagChange(null); setDropdownOpen(false); }}
              className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                !selectedTag
                  ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              All Topics
            </button>
            <hr className="my-1 border-slate-200 dark:border-slate-700" />
            {tags.map((tag) => (
              <button
                key={tag.slug}
                role="option"
                aria-selected={selectedTag === tag.slug}
                onClick={() => { handleTagChange(tag.slug); setDropdownOpen(false); }}
                className={`w-full px-4 py-2 text-left text-sm transition-colors flex items-center justify-between ${
                  selectedTag === tag.slug
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                    : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span>{tag.name}</span>
                <span className="text-slate-400 dark:text-slate-500">{tag._count?.posts || 0}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedTag && (
        <div className="mt-4 flex items-center gap-2">
          <Tag variant="primary" className="gap-1">
            {tags.find(t => t.slug === selectedTag)?.name}
            <button
              onClick={() => handleTagChange(null)}
              className="ml-1 hover:opacity-70"
              aria-label="Remove tag filter"
            >
              <X className="h-3 w-3" />
            </button>
          </Tag>
        </div>
      )}
    </div>
  );
}