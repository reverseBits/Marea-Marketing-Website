import { notFound } from 'next/navigation'
import { getArticleBySlug, getAllArticleSlugs, getAllArticles } from '@/lib/articles'
import { SITE_URL } from '@/lib/site'
import { MDXRemote } from 'next-mdx-remote/rsc'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import ArticleCard from '@/app/components/ArticleCard'
import PlayStoreLink from '@/app/components/PlayStoreLink'
import ArticleTracker from '@/app/components/ArticleTracker'
import TableOfContents from '@/app/components/TableOfContents'

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs()
  return slugs.map(slug => ({ slug }))
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: `${article.seoTitle ?? article.title} | Marea`,
    description: article.hook,
    keywords: article.tags,
    alternates: {
      canonical: `/articles/${slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.hook,
      type: 'article',
      url: `/articles/${slug}/`,
      publishedTime: article.published,
      modifiedTime: article.updated ?? article.published,
      images: article.image ? [{ url: `/images/${article.image}`, alt: article.title }] : [],
      authors: ['Marea'],
      section: article.category,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.hook,
      images: article.image ? [`/images/${article.image}`] : [],
    },
  }
}

const CAT_CLASS: Record<string, string> = {
  'Cycle 101': 'cat-cycle',
  'Movement':  'cat-movement',
  'Stress':    'cat-stress',
  'Food':      'cat-food',
  'Sleep':     'cat-sleep',
  'Hormones':  'cat-hormones',
  'Pain':      'cat-pain',
  'Skin':      'cat-skin',
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [article, allArticles] = await Promise.all([
    getArticleBySlug(slug),
    getAllArticles(),
  ])
  if (!article) notFound()

  const related = allArticles
    .filter(a => a.slug !== slug && (a.category === article.category || a.tags.some(t => article.tags.includes(t))))
    .slice(0, 4)

  const catClass = CAT_CLASS[article.category] ?? 'cat-cycle'

  const articleLd = {
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.hook,
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    author: { '@type': 'Organization', name: 'Marea', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Marea', url: SITE_URL },
    url: `${SITE_URL}/articles/${slug}/`,
    ...(article.image && { image: `${SITE_URL}/images/${article.image}` }),
    keywords: article.tags.join(', '),
    articleSection: article.category,
    timeRequired: `PT${article.readTime.replace(' min', 'M')}`,
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      articleLd,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Marea', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Articles', item: `${SITE_URL}/articles/` },
          { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE_URL}/articles/${slug}/` },
        ],
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArticleTracker slug={slug} title={article.title} category={article.category} readTime={article.readTime} />
      <nav className="article-page-nav">
        <Link href="/" className="nav-logo">
          <svg height="22" viewBox="175 428 705 157" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: 'auto', display: 'block' }}>
            <g transform="translate(109.5, 397.0) scale(1.15)">
              <path d="M 70,150 C 110,150 135,100 165,100 S 210,150 235,150 C 280,150 315,70 358,70 S 405,150 430,150 C 475,150 535,102 590,70 C 610,60 625,54 630,52" fill="none" stroke="#7A4545" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="650" cy="46" r="13" fill="#7A4545" />
            </g>
          </svg>
          <span className="nav-wordmark">Marea</span>
        </Link>
        <Link href="/articles" className="article-back-link">← All articles</Link>
      </nav>

      <div className="article-detail-wrap">
        <div className="article-detail-layout">
          <main className="article-content">
            {article.image ? (
              <div className="article-hero-wrap">
                <Image
                  src={`/images/${article.image}`}
                  alt={article.title}
                  fill
                  unoptimized
                  priority
                />
              </div>
            ) : (
              <div className={`ac ${catClass}`} style={{ borderRadius: 16, marginBottom: '1.75rem', height: 200, cursor: 'default' }}>
                <div className="ac-banner" style={{ height: '100%' }}>
                  <span className="ac-cat-pill">{article.category}</span>
                  <div className="ac-banner-orb ac-banner-orb-1" />
                  <div className="ac-banner-orb ac-banner-orb-2" />
                </div>
              </div>
            )}

            <div className="article-meta-bar">
              {article.tags.map(tag => (
                <span key={tag} className={`article-tag ${catClass}`} style={{ background: 'var(--cat-pill-bg)', color: 'var(--cat-pill-text)' }}>
                  {tag}
                </span>
              ))}
              <span className="article-read-time">{article.readTime} read</span>
              <span className="article-read-time">
                {article.updated
                  ? <>Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time></>
                  : <>Published <time dateTime={article.published}>{formatDate(article.published)}</time></>}
              </span>
            </div>

            <h1>{article.title}</h1>
            <p className="article-hook-lede">{article.hook}</p>

            {article.tldr && (
              <div className="tldr-box">
                <span className="label">TL;DR</span>
                <p>{article.tldr}</p>
              </div>
            )}

            <MDXRemote source={article.content} />
            <div id="article-end-sentinel" />
            <div className="takeaway-box">
              <span className="label">Track your cycle privately</span>
              <p>
                Marea is a free period tracker for Android. It works offline and keeps your cycle data on your phone.{' '}
                <PlayStoreLink source="article_end">Get Marea on Google Play</PlayStoreLink>, read{' '}
                <Link href="/private-period-tracker/">how Marea keeps your data private</Link>, or see{' '}
                <Link href="/private-period-tracker-comparison/">how private period trackers compare</Link>.
              </p>
            </div>
            <p>
              This article is general information, not medical advice. If something worries you, speak to a doctor.
            </p>
          </main>

          <aside className="article-sidebar">
            <TableOfContents />
            {related.length > 0 && (
              <>
                <p className="sidebar-heading">Suggested reads</p>
                <div className="sidebar-cards">
                  {related.map(a => (
                    <ArticleCard
                      key={a.slug}
                      slug={a.slug}
                      title={a.title}
                      hook={a.hook}
                      category={a.category}
                      readTime={a.readTime}
                      image={a.image}
                      source="article_sidebar"
                    />
                  ))}
                </div>
              </>
            )}
          </aside>
        </div>
      </div>
    </>
  )
}
