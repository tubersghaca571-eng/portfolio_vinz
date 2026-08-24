import { Metadata } from 'next';
import { postsApi } from '@/lib/api';
import { BlogGrid } from './BlogGrid';
import { BlogFilterClient } from './BlogFilterClient';

export const metadata: Metadata = {
  title: 'Blog | Portfolio',
  description: 'Articles about software development, tutorials, and technical insights.',
};

interface BlogPageProps {
  searchParams: Promise<{ tag?: string; page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const tag = params.tag;
  const page = parseInt(params.page || '1');

  const { posts, pagination } = await postsApi.list({
    tag,
    page: page.toString(),
    limit: '10',
    published: 'true',
  });

  const { tags } = await postsApi.tags();

  return (
    <div className="container section">
      <div className="mb-12">
        <h1 className="section-title">Blog</h1>
        <p className="section-subtitle">
          Thoughts on software development, tutorials, and technical deep-dives.
        </p>
      </div>

      <BlogFilterClient tags={tags} initialTag={tag} />
      <BlogGrid posts={posts} pagination={pagination} currentTag={tag} />
    </div>
  );
}