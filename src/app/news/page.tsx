import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "@/components/Icons";
import { getPublishedPosts } from "@/lib/posts";
import styles from "./News.module.css";

export const metadata = {
  title: "News & Insights | Ocearis Alliance Maritime Intelligence",
  description:
    "Stay up-to-date with maritime industry trends, global shipping regulations, green propulsion technology, and simulator upgrades.",
};

export const revalidate = 0;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function NewsPage() {
  const posts = await getPublishedPosts();
  const featuredArticle = posts[0];
  const remainingArticles = posts.slice(1);

  return (
    <main className={styles.page}>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <section className={styles.header}>

        <div className={styles.headerGlow}></div>

        <div className="container">

          <div className={styles.headerContent}>

            <div className={styles.eyebrow}>
              <span></span>
              Maritime Intelligence
              <span></span>
            </div>

            <h1>
              News &
              <em> Insights</em>
            </h1>

            <p>
              Expert maritime analysis, fleet performance insights,
              environmental regulatory updates, and academy
              announcements from across the global shipping industry.
            </p>

          </div>

        </div>

        <div className={styles.headerBottom}>
          <span>OCEARIS ALLIANCE</span>
          <span>MARITIME INTELLIGENCE &amp; INSIGHTS</span>
        </div>

      </section>


      {/* =====================================================
          NEWS CONTENT
      ===================================================== */}

      <section className={styles.newsContainer}>

        <div className="container">

          {/* Section intro */}

          <div className={styles.sectionIntro}>

            <div>
              <span>FROM THE BRIDGE</span>

              <h2>
                Latest Maritime
                <em> Perspectives</em>
              </h2>
            </div>

            <p>
              Insights from our maritime professionals on the
              technologies, regulations, and operational challenges
              shaping the future of global shipping.
            </p>

          </div>


          {!featuredArticle && (
            <p style={{ color: "var(--color-text-muted-dark)" }}>
              No articles published yet. Check back soon.
            </p>
          )}


          {/* =================================================
              FEATURED ARTICLE
          ================================================= */}

          {featuredArticle && (
            <Link href={`/news/${featuredArticle.slug}`} className={styles.featuredCard}>

              <div className={styles.featuredImage}>

                <img
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.title}
                />

                <div className={styles.featuredOverlay}></div>

                <span className={styles.featuredNumber}>
                  01
                </span>

                <span className={styles.featuredBadge}>
                  Featured Insight
                </span>

              </div>


              <div className={styles.featuredContent}>

                <div className={styles.meta}>

                  <span className={styles.category}>
                    {featuredArticle.category}
                  </span>

                  <span className={styles.date}>
                    <Calendar size={13} />
                    {formatDate(featuredArticle.publishedAt)}
                  </span>

                </div>


                <h2>
                  {featuredArticle.title}
                </h2>


                <div className={styles.featuredLine}></div>


                <p>
                  {featuredArticle.excerpt}
                </p>

                <span className={styles.readMore}>
                  Read Full Story
                  <ArrowRight size={16} />
                </span>

              </div>

            </Link>
          )}


          {/* =================================================
              ARTICLE GRID
          ================================================= */}

          {remainingArticles.length > 0 && (
            <>
              <div className={styles.gridHeader}>

                <span>MORE INSIGHTS</span>

                <div></div>

              </div>


              <div className={styles.newsGrid}>

                {remainingArticles.map((article, idx) => (

                  <Link
                    href={`/news/${article.slug}`}
                    key={article.slug}
                    className={styles.newsCard}
                  >

                    <div className={styles.imageWrapper}>

                      <img
                        src={article.coverImage}
                        alt={article.title}
                        loading="lazy"
                      />

                      <div className={styles.imageOverlay}></div>

                      <span className={styles.cardNumber}>
                        {String(idx + 2).padStart(2, "0")}
                      </span>

                      <span className={styles.cardCategory}>
                        {article.category}
                      </span>

                    </div>


                    <div className={styles.cardContent}>

                      <div className={styles.date}>
                        <Calendar size={12} />
                        {formatDate(article.publishedAt)}
                      </div>

                      <h3>
                        {article.title}
                      </h3>

                      <p>
                        {article.excerpt}
                      </p>

                      <span className={styles.cardLink}>
                        Read More
                        <ArrowRight size={14} />
                      </span>

                    </div>

                  </Link>

                ))}

              </div>
            </>
          )}

        </div>

      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className={styles.bottomCta}>

        <div className="container">

          <div className={styles.bottomCtaInner}>

            <div>

              <span>STAY AHEAD OF THE CURRENT</span>

              <h2>
                Explore the future
                <em> of maritime.</em>
              </h2>

            </div>

            <Link
              href="/contact"
              className={styles.ctaButton}
            >
              Speak With Our Team
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
