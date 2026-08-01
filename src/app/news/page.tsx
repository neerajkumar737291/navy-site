import React from "react";
import { ArrowRight, Calendar } from "@/components/Icons";
import styles from "./News.module.css";

export const metadata = {
  title: "News & Insights | Ocearis Alliance Maritime Intelligence",
  description: "Stay up-to-date with maritime industry trends, global shipping regulations, green propulsion technology, and simulator upgrades.",
};

export default function NewsPage() {
  const articles = [
    {
      category: "Sustainability",
      date: "July 24, 2026",
      title: "Decarbonizing the Seas: Navigating the EU ETS & Alternative Fuels",
      excerpt: "An in-depth analysis of how shipowners are complying with the newly expanded EU Emissions Trading System using biofuel mixtures and rotor-sail configurations.",
      imageUrl: "https://images.unsplash.com/photo-1473876613947-aa72832c02e1?auto=format&fit=crop&q=80&w=600",
    },
    {
      category: "Technology",
      date: "July 18, 2026",
      title: "Smart Fleets: Integrating AI in Route Planning and Vessel Operations",
      excerpt: "How real-time satellite data and AI weather forecasting algorithms are saving managed fleets up to 8% in heavy fuel oil consumption per voyage.",
      imageUrl: "https://images.unsplash.com/photo-1518152006812-cdab29b069a8?auto=format&fit=crop&q=80&w=600",
    },
    {
      category: "Academy",
      date: "June 29, 2026",
      title: "Ocearis Upgrades Singapore Academy with Wärtsilä Simulators",
      excerpt: "Our state-of-the-art navigation academy has installed a dual bridge simulator system to prepare officers for extreme polar and heavy traffic conditions.",
      imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
    },
    {
      category: "Operations",
      date: "June 12, 2026",
      title: "Managing Geopolitical Risks & Crew Safety in Chokepoint Transits",
      excerpt: "A practical guide for Chief Officers and ship operators navigating safety protocols in international canals, strait crossings, and high-risk zones.",
      imageUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1>News & Insights</h1>
          <p>
            Expert maritime analysis, fleet performance insights, environmental regulatory updates, and academy announcements.
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className={styles.newsContainer}>
        <div className="container">
          <div className={styles.newsGrid}>
            {articles.map((article, idx) => (
              <article key={idx} className={styles.newsCard}>
                {/* News Image */}
                <div className={styles.imageWrapper}>
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    loading="lazy"
                  />
                </div>

                {/* News Details */}
                <div className={styles.cardContent}>
                  <div className={styles.meta}>
                    <span>{article.category}</span>
                    <span className={styles.date} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Calendar size={12} />
                      {article.date}
                    </span>
                  </div>
                  <h2 className={styles.newsTitle}>{article.title}</h2>
                  <p className={styles.newsExcerpt}>{article.excerpt}</p>
                  <div className={styles.readMoreBtn}>
                    <span>Read Article</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
