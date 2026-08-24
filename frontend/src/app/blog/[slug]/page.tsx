import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { postsApi } from '@/lib/api';
import { BlogPostDetail } from './BlogPostDetail';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { post } = await postsApi.get(slug);
    return {
      title: `${post.title} | Portfolio`,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        images: post.coverImage ? [post.coverImage] : [],
        type: 'article',
        publishedTime: post.publishedAt || post.createdAt,
        authors: [post.author?.name || 'Unknown'],
      },
    };
  } catch {
    return { title: 'Post Not Found | Portfolio' };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  
  try {
    const { post } = await postsApi.get(slug);
    if (!post.published) notFound();
    return <BlogPostDetail post={post} />;
  } catch {
    notFound();
  }
}