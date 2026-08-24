'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Github, Twitter, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Post } from '@portfolio/shared';

const components = {
  h1: (props: any) => <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 mt-8 first:mt-0" {...props} />,
  h2: (props: any) => <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 mt-8" {...props} />,
  h3: (props: any) => <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 mt-6" {...props} />,
  p: (props: any) => <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4" {...props} />,
  ul: (props: any) => <ul className="list-disc list-inside text-slate-700 dark:text-slate-300 mb-4 space-y-2" {...props} />,
  ol: (props: any) => <ol className="list-decimal list-inside text-slate-700 dark:text-slate-300 mb-4 space-y-2" {...props} />,
  li: (props: any) => <li className="leading-relaxed" {...props} />,
  a: (props: any) => <a className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 underline" {...props} />,
  code: (props: any) => <code className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm font-mono text-primary-700 dark:text-primary-400" {...props} />,
  pre: (props: any) => <pre className="bg-slate-900 dark:bg-slate-950 rounded-lg p-4 overflow-x-auto mb-4"><code className="text-slate-100 dark:text-slate-100 font-mono text-sm" {...props} /></pre>,
  blockquote: (props: any) => <blockquote className="border-l-4 border-primary-500 pl-4 italic text-slate-600 dark:text-slate-400 my-4" {...props} />,
  img: (props: any) => <img className="rounded-lg my-6 max-w-full h-auto" {...props} />,
  hr: () => <hr className="my-8 border-slate-200 dark:border-slate-700" />,
  table: (props: any) => <div className="overflow-x-auto my-6"><table className="w-full border-collapse" {...props} /></div>,
  th: (props: any) => <th className="border border-slate-300 dark:border-slate-600 px-4 py-2 text-left font-semibold bg-slate-100 dark:bg-slate-800" {...props} />,
  td: (props: any) => <td className="border border-slate-300 dark:border-slate-600 px-4 py-2" {...props} />,
};

interface BlogPostDetailProps {
  post: Post;
}

export function BlogPostDetail({ post }: BlogPostDetailProps) {
  const readingTime = Math.ceil(post.content.length / 1000);

  return (
    <div className="container section">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <header className="mb-12">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map(({ tag }) => (
              <Badge key={tag.id} variant="outline">{tag.name}</Badge>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {readingTime} min read
            </span>
          </div>
        </header>

        {post.coverImage && (
          <div className="relative aspect-video rounded-2xl overflow-hidden mb-12">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 prose prose-slate dark:prose-invert max-w-none">
            <MDXRemote source={post.content} components={components} />
          </div>

          <aside className="lg:col-span-1">
            <Card className="sticky top-24 space-y-6">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Share this post</h3>
                <div className="flex gap-3">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-500 hover:text-sky-500 hover:bg-sky-50 dark:hover:bg-sky-900/30 dark:text-slate-400 transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 dark:text-slate-400 transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <button
                    onClick={async () => {
                      if (navigator.share) {
                        await navigator.share({ title: post.title, url: window.location.href });
                      }
                    }}
                    className="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/30 dark:text-slate-400 transition-colors"
                    aria-label="Share"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(({ tag }) => (
                    <Badge key={tag.id} variant="default">{tag.name}</Badge>
                  ))}
                </div>
              </div>

              {post.author && (
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Author</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <span className="text-primary-700 dark:text-primary-400 font-medium">
                        {post.author.name?.charAt(0).toUpperCase() || 'A'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{post.author.name || 'Anonymous'}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{post.author.email}</p>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </aside>
        </div>
      </motion.article>
    </div>
  );
}