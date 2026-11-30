import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { blogPosts } from '@/lib/blogPosts'
import BlogPostContent from './BlogPostContent'

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return { title: 'Article Not Found' }
  // Same value as the canonical. This openGraph object replaces the layout's,
  // so url is not inherited and title, description, and article fields stay.
  const canonical = `https://www.texashomesdirect.com/blog/${post.slug}`
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonical,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      ...(post.dateModified ? { modifiedTime: post.dateModified } : {}),
    },
    ...(post.dateModified
      ? {
          twitter: {
            card: 'summary_large_image' as const,
            title: post.title,
            description: post.excerpt,
          },
        }
      : {}),
    alternates: { canonical },
  }
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()
  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2)
    .map(({ slug, title, excerpt }) => ({ slug, title, excerpt }))
  return <BlogPostContent post={post} related={related} />
}
