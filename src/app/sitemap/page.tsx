import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@/components/Icons";
import { getPublishedPosts } from "@/lib/posts";
import styles from "./Sitemap.module.css";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "A full directory of every page on the Ocearis Alliance website.",
  alternates: { canonical: "/sitemap" },
};

export const revalidate = 0;

const SECTIONS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services" },
      { label: "Our People", href: "/people" },
    ],
  },
  {
    title: "Careers & Contact",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "News & Insights",
    links: [{ label: "All News & Insights", href: "/news" }],
  },
];

export default async function SitemapPage() {
  const posts = await getPublishedPosts();

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <div className="container">
          <h1>Sitemap</h1>
          <p>A complete directory of every page on the Ocearis Alliance website.</p>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          <div className={styles.grid}>
            {SECTIONS.map((section) => (
              <div key={section.title} className={styles.card}>
                <h2>{section.title}</h2>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>
                        <ArrowRight size={14} />
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className={styles.card}>
              <h2>Latest Insights</h2>
              {posts.length === 0 ? (
                <p className={styles.empty}>No articles published yet.</p>
              ) : (
                <ul>
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/news/${post.slug}`}>
                        <ArrowRight size={14} />
                        <span>{post.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
