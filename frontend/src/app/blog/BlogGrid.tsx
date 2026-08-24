'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { Pagination } from '@/components/ui/Pagination';
import { Post } from '@portfolio/shared';
import { useRouter, useSearchParams } from 'next/navigation';

interface BlogGridProps {
  posts: Post[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
  currentTag?: string;
}

export function BlogGrid({ posts, pagination, currentTag }: BlogGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    router.push(`/blog?${params.toString()}`);
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
          <svg className="h-10 w-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No posts found</h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">Try adjusting your filters or browse all posts.</p>
        <button
          onClick={() => router.push('/blog')}
          className="btn-outline"
        >
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Card hover className="flex flex-col h-full" padding="md">
              {post.coverImage && (
                <Link href={`/blog/${post.slug}`} className="-mx-6 -mt-6 mb-6 rounded-t-xl overflow-hidden aspect-video">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </Link>
              )}

              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  {post.tags.map(({ tag }) => (
                    <Badge key={tag.id} variant="outline" size="sm">{tag.name}</Badge>
                  ))}
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-500 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {Math.ceil(post.content.length / 1000)} min read
                  </span>
                </div>
              </div>
            </Card>
          </motion.article>
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </>
  );
}