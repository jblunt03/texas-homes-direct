import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { blogPosts } from '@/lib/blogPosts'
import { isLaunchBlog, SITE_ORIGIN } from '@/lib/launch'
import BlogPostContent from './BlogPostContent'

export async function generateStaticParams() {
 return blogPosts.filter((p) => isLaunchBlog(p.slug)).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
 params,
}: {
 params: { slug: string }
}): Promise<Metadata> {
 const post = blogPosts.find((p) => p.slug === params.slug && isLaunchBlog(p.slug))
 if (!post) return { title: 'Article Not Found' }
 const title = post.seoTitle ?? post.title
 return {
 title: post.seoTitle ? { absolute: post.seoTitle } : post.title,
 description: post.excerpt,
 openGraph: {
 title,
 description: post.excerpt,
 type: 'article',
 url: `${SITE_ORIGIN}/blog/${post.slug}`,
 publishedTime: post.date,
 authors: ['Texas Mobile Home Co'],
 },
 twitter: {
 card: 'summary_large_image' as const,
 title,
 description: post.excerpt,
 },
 alternates: { canonical: `${SITE_ORIGIN}/blog/${post.slug}` },
 }
}

export default function BlogPostPage({
 params,
}: {
 params: { slug: string }
}) {
 const post = blogPosts.find((p) => p.slug === params.slug && isLaunchBlog(p.slug))
 if (!post) notFound()
 const related = blogPosts
 .filter((p) => isLaunchBlog(p.slug) && p.slug !== post.slug)
 .slice(0, 2)
 .map(({ slug, title, excerpt }) => ({ slug, title, excerpt }))
 return <BlogPostContent post={post} related={related} />
}
