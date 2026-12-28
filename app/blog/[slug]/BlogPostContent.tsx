'use client'
import Link from 'next/link'
import { BlogPost } from '@/lib/blogPosts'
import { useLang } from '@/components/LanguageContext'
import FaqAccordion from '@/components/FaqAccordion'
import LeadForm from '@/components/LeadForm'
import PageHero from '@/components/ui/PageHero'
import { withFaqHtml } from '@/lib/flaggedCopy'

const SITE = 'https://texasmobilehomeco.com'

function renderMarkdown(md: string): string {
 // very light markdown: ## headers, **bold**, paragraphs, lists
 const lines = md.split('\n')
 let html = ''
 let inList = false
 let listType: 'ul' | 'ol' | null = null
 const closeList = () => {
 if (inList && listType) {
 html += `</${listType}>`
 inList = false
 listType = null
 }
 }

 const inline = (s: string) =>
 s
 .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
 .replace(/\*(.+?)\*/g, '<em>$1</em>')
 .replace(
 /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,
 '<a class="text-gold-700 font-semibold" href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
 )
 .replace(
 /\[([^\]]+)\]\((\/[^)\s]*)\)/g,
 '<a class="text-gold-700 font-semibold" href="$2">$1</a>',
 )

 let inTable = false
 const closeTable = () => {
 if (inTable) {
 html += '</tbody></table>'
 inTable = false
 }
 }

 for (const raw of lines) {
 const line = raw.trimEnd()
 if (!line.trim()) {
 closeList()
 closeTable()
 continue
 }
 if (line.startsWith('|')) {
 closeList()
 const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
 if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue
 if (!inTable) {
 html += '<table><thead><tr>'
 html += cells.map((cell) => `<th>${inline(cell)}</th>`).join('')
 html += '</tr></thead><tbody>'
 inTable = true
 } else {
 html += '<tr>'
 html += cells.map((cell) => `<td>${inline(cell)}</td>`).join('')
 html += '</tr>'
 }
 continue
 }
 closeTable()
 if (line.startsWith('> ')) {
 closeList()
 html += `<blockquote><p>${inline(line.slice(2))}</p></blockquote>`
 } else if (line.startsWith('## ')) {
 closeList()
 html += `<h2>${inline(line.slice(3))}</h2>`
 } else if (line.startsWith('### ')) {
 closeList()
 html += `<h3>${inline(line.slice(4))}</h3>`
 } else if (/^[-*] /.test(line)) {
 if (!inList || listType !== 'ul') {
 closeList()
 html += '<ul>'
 inList = true
 listType = 'ul'
 }
 html += `<li>${inline(line.replace(/^[-*] /, ''))}</li>`
 } else if (/^\d+\.\s/.test(line)) {
 if (!inList || listType !== 'ol') {
 closeList()
 html += '<ol>'
 inList = true
 listType = 'ol'
 }
 html += `<li>${inline(line.replace(/^\d+\.\s/, ''))}</li>`
 } else {
 closeList()
 html += `<p>${inline(line)}</p>`
 }
 }
 closeList()
 closeTable()
 return html
}

export default function BlogPostContent({
 post,
 related,
}: {
 post: BlogPost
 related: Pick<BlogPost, 'slug' | 'title' | 'excerpt'>[]
}) {
 const { t } = useLang()
 const fmtDate = (d: string) =>
 new Date(d).toLocaleDateString('en-US', {
 month: 'long',
 day: 'numeric',
 year: 'numeric',
 })

 const pageUrl = `${SITE}/blog/${post.slug}`
 const breadcrumbSchema = {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 itemListElement: [
 { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
 { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
 { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
 ],
 }
 const faqSchema = post.faq
 ? {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: post.faq.map((item) => ({
 '@type': 'Question',
 name: item.q,
 acceptedAnswer: { '@type': 'Answer', text: item.a },
 })),
 }
 : null

 const articleImage = post.image
 ? post.image.startsWith('http')
 ? post.image
 : `${SITE}${post.image}`
 : undefined
 const articleSchema: Record<string, unknown> = {
 '@context': 'https://schema.org',
 '@type': ['Article', 'BlogPosting'],
 headline: post.title,
 datePublished: post.date,
 dateModified: post.dateModified ?? post.date,
 author: { '@id': `${SITE}/#org` },
 publisher: { '@id': `${SITE}/#org` },
 description: post.excerpt,
 }
 articleSchema.url = pageUrl
 articleSchema.mainEntityOfPage = pageUrl
 if (articleImage) {
 articleSchema.image = articleImage
 }

 const formatIsoDate = (iso: string) => {
 const [year, month, day] = iso.split('-').map(Number)
 return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
 month: 'long',
 day: 'numeric',
 year: 'numeric',
 timeZone: 'UTC',
 })
 }

 return (
 <>
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
 />
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
 />
 {faqSchema && (
 <script
 type="application/ld+json"
 dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
 />
 )}
<PageHero
        eyebrow="Buyer’s blog"
        title={post.title}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]}
      >
        <p className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
          <span>
            {t.blog.by} <strong className="text-white">{post.author}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>{fmtDate(post.date)}</span>
          {post.dateModified && (
            <>
              <span aria-hidden="true">·</span>
              <span>Updated {formatIsoDate(post.dateModified)}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>
            {post.readTime} {t.blog.readTime}
          </span>
        </p>
      </PageHero>

      <article className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <div
            className="prose-article"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
          />
          {post.faq && post.faq.length > 0 && (
            <div className="bmh-faq-speakable mt-12">
              <h2 className="m-0 mb-5 text-2xl font-bold tracking-tight text-navy">Frequently asked questions</h2>
              <FaqAccordion items={withFaqHtml(post.faq)} defaultOpen={0} />
            </div>
          )}
          <p className="mt-10 text-sm">
            <Link href="/blog" className="font-semibold text-red hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-red">
              ← Back to Blog
            </Link>
          </p>
        </div>
      </article>

      <section id="get-info" aria-labelledby="post-form-heading" className="scroll-mt-28 bg-navy-50 py-12 sm:py-14">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h2 id="post-form-heading" className="m-0 mb-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Ready to find your home? Talk to Justin.
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-6">
            <LeadForm source={`blog-${post.slug}`} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-white py-12 sm:py-14">
          <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-8">
            <h2 id="related-heading" className="m-0 text-2xl font-bold tracking-tight text-navy">
              {t.blog.related}
            </h2>
            <ul className="m-0 mt-6 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/blog/${r.slug}`} className="bmh-blog-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-red">
                    <span className="block h-1.5 bg-gradient-to-r from-navy to-red" aria-hidden="true" />
                    <span className="flex flex-1 flex-col gap-3 p-6">
                      <span className="bmh-blog-card-title">{r.title}</span>
                      <span className="text-[15px] leading-relaxed text-slate-600">{r.excerpt}</span>
                      <span className="mt-auto pt-2 text-sm font-semibold text-red">Read the guide →</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
