'use client'
import { useState } from 'react'
import Link from 'next/link'
import SiteLeadForm from '@/components/SiteLeadForm'
import PageHero from '@/components/ui/PageHero'
import Badge from '@/components/ui/Badge'

export type BlogCat = 'all' | 'financing' | 'floorplans' | 'land' | 'delivery' | 'buying'

export interface BlogPostItem {
 slug: string
 title: string
 excerpt: string
 readTime: string
 cat: BlogCat
 catLabel: string
 phLabel: string
 featured?: boolean
}

const FILTERS: { key: BlogCat; label: string }[] = [
 { key: 'all', label: 'All posts' },
 { key: 'financing', label: 'Financing' },
 { key: 'floorplans',label: 'Floor plans' },
 { key: 'land', label: 'Land & permits' },
 { key: 'delivery', label: 'Delivery & setup' },
 { key: 'buying', label: 'First-time buyers' },
]

function PostMeta({ post, withCat = true }: { post: BlogPostItem; withCat?: boolean }) {
  return (
    <p className="m-0 flex flex-wrap items-center gap-x-2 text-[13px] text-slate-600">
      {withCat && <span className="font-semibold text-navy">{post.catLabel}</span>}
      {withCat && <span aria-hidden="true">·</span>}
      <span>{post.readTime} read</span>
    </p>
  )
}

export default function BlogClient({ posts }: { posts: BlogPostItem[] }) {
  const [activeFilter, setActiveFilter] = useState<BlogCat>('all')

  const featured = posts.find((p) => p.featured) ?? posts[0]
  const filtered = activeFilter === 'all' ? posts : posts.filter((p) => p.cat === activeFilter)
  const filters = FILTERS.filter((f) => f.key === 'all' || posts.some((p) => p.cat === f.key))

  return (
    <>
      <PageHero eyebrow="Buyer’s blog" title="Straight answers on buying a manufactured home." crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}>
        <p>
          Plain-language guides on financing, choosing a floor plan, prepping your land, and what
          to expect on delivery day. Written by the people who actually sell and set these homes.
        </p>
      </PageHero>

      {/* CATEGORY FILTERS */}
      <div className="border-b border-slate-200 bg-white py-5">
        <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
          <div role="group" aria-label="Filter posts by category" className="flex flex-wrap gap-2">
            {filters.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeFilter === key}
                className={`bmh-pill${activeFilter === key ? ' bmh-is-active' : ''}`}
                onClick={() => setActiveFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURED POST */}
      {activeFilter === 'all' && featured && (
        <section aria-label="Featured post" className="bg-white pt-10">
          <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
            <article className="relative flex flex-col gap-4 rounded-2xl bg-navy p-6 text-white shadow-card sm:p-10">
              <div><Badge tone="red">Featured</Badge></div>
              <h2 className="m-0 max-w-3xl text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
                <Link href={`/blog/${featured.slug}`} className="bmh-card-link text-white">
                  {featured.title}
                </Link>
              </h2>
              <p className="m-0 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{featured.excerpt}</p>
              <p className="m-0 flex flex-wrap items-center gap-x-2 text-sm text-white/75">
                <span>By the Texas Mobile Home Co team</span>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime} read</span>
                <span aria-hidden="true">·</span>
                <span>{featured.catLabel}</span>
              </p>
              <span className="mt-1 text-sm font-semibold text-white">Read the guide →</span>
            </article>
          </div>
        </section>
      )}

      {/* POST GRID */}
      <section aria-label="All posts" className="bg-white py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
          {filtered.length > 0 ? (
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="bmh-blog-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-red">
                    <span className="block h-1.5 bg-gradient-to-r from-navy to-red" aria-hidden="true" />
                    <span className="flex flex-1 flex-col gap-3 p-6">
                      <PostMeta post={post} />
                      <h3 className="bmh-blog-card-title">{post.title}</h3>
                      <span className="text-[15px] leading-relaxed text-slate-600">{post.excerpt}</span>
                      <span className="mt-auto pt-2 text-sm font-semibold text-red">Read the guide →</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="bmh-lead bmh-muted" style={{ textAlign: 'center', padding: '48px 0' }}>
              No posts in this category yet — check back soon.
            </p>
          )}
        </div>
      </section>

      {/* NEWSLETTER + FORM */}
      <section id="get-info" aria-labelledby="blog-form-heading" className="scroll-mt-28 bg-navy-50 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-3xl px-5 text-center lg:px-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-red">Newsletter</p>
          <h2 id="blog-form-heading" className="m-0 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            One short email a month, nothing but useful.
          </h2>
          <p className="mb-8 mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            New floor plans, market updates, and the occasional first-time-buyer tip. No spam, no
            sales pitches — and you can opt out in one click.
          </p>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-card sm:p-6">
            <SiteLeadForm />
          </div>
        </div>
      </section>
    </>
  )
}
