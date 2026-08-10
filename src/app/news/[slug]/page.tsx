import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar } from "@/components/Icons";
import { getPostBySlug, getPublishedPosts } from "@/lib/posts";
import styles from "./Article.module.css";

export const revalidate = 0;

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) return {};

  const title = post.seoTitle || `${post.title} | Ocearis Alliance`;
  const description = post.seoDescription || post.excerpt;

  return {
    title,
    description,
    alternates: { canonical: `/news/${post.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags,
      images: post.coverImage ? [post.coverImage] : undefined,
      url: `/news/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) notFound();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? [post.coverImage] : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    author: { "@type": "Organization", name: "Ocearis Alliance" },
    publisher: {
      "@type": "Organization",
      name: "Ocearis Alliance",
      logo: { "@type": "ImageObject", url: `${siteUrl}/navy-logo-updated.png` },
    },
    mainEntityOfPage: `${siteUrl}/news/${post.slug}`,
  };

  const paragraphs = post.content.split(/\n{2,}/).filter(Boolean);

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className={styles.header}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/news">News &amp; Insights</Link>
            <span>/</span>
            <span>{post.category}</span>
          </nav>

          <span className={styles.category}>{post.category}</span>
          <h1>{post.title}</h1>

          <div className={styles.meta}>
            <span className={styles.date}>
              <Calendar size={14} />
              {formatDate(post.publishedAt)}
            </span>
          </div>
        </div>
      </section>

      {post.coverImage && (
        <div className={styles.coverWrap}>
          <div className="container">
            <img src={post.coverImage} alt={post.title} className={styles.cover} />
          </div>
        </div>
      )}

      <section className={styles.content}>
        <div className="container">
          <article className={styles.article}>
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </article>

          {post.tags.length > 0 && (
            <div className={styles.tags}>
              {post.tags.map((tag) => (
                <span key={tag} className={styles.tag}>#{tag}</span>
              ))}
            </div>
          )}

          <Link href="/news" className={styles.backLink}>
            <ArrowRight size={16} style={{ transform: "rotate(180deg)" }} />
            Back to News & Insights
          </Link>
        </div>
      </section>
    </main>
  );
}
