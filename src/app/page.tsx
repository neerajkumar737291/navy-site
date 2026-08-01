import React from "react";
import Link from "next/link";
import {
  Anchor,
  ShipWheel,
  Compass,
  CargoShip,
  Crew,
  Training,
  ArrowRight,
} from "@/components/Icons";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className="container">
          <div className={`${styles.heroContent} animate-fade-in`}>
            <div className={styles.subtitle}>
              <Anchor size={18} />
              <span>Sailing with Precision, Leading with Integrity</span>
            </div>
            <h1 className={styles.title}>
              Global Maritime <span>Excellence</span> & Ship Management
            </h1>
            <p className={styles.description}>
              We are a premier global maritime logistics and vessel management provider. Combining legacy experience with cutting-edge technology to navigate the global oceans safely.
            </p>
            <div className={styles.btnGroup}>
              <Link href="/services" className="btn-primary">
                Explore Our Services <ArrowRight size={18} />
              </Link>
              <Link href="/careers" className="btn-secondary">
                Join Our Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>650+</div>
              <div className={styles.statLabel}>Vessels Managed</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>28,000+</div>
              <div className={styles.statLabel}>Active Seafarers</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>120M+</div>
              <div className={styles.statLabel}>Safe Man-Hours</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>22</div>
              <div className={styles.statLabel}>Global Offices</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Pillars */}
      <section className={`${styles.pillarsSection} section-padding`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>What We Do</span>
            <h2 className={styles.sectionTitle}>Our Core Maritime Operations</h2>
            <p style={{ color: "var(--color-text-muted-dark)" }}>
              Providing comprehensive, premium end-to-end maritime solutions across the globe with complete safety compliance.
            </p>
          </div>

          <div className={styles.pillarsGrid}>
            {/* Pillar 1 */}
            <div className={styles.pillarCard}>
              <div className={styles.iconWrapper}>
                <CargoShip size={32} />
              </div>
              <h3 className={styles.pillarTitle}>Vessel Management</h3>
              <p className={styles.pillarText}>
                Complete technical, operational, and financial management of various vessel types, ensuring maximal compliance and efficiency at sea.
              </p>
              <Link href="/services#vessel-management" className={styles.learnMore}>
                Read More <ArrowRight size={16} />
              </Link>
            </div>

            {/* Pillar 2 */}
            <div className={styles.pillarCard}>
              <div className={styles.iconWrapper}>
                <Crew size={32} />
              </div>
              <h3 className={styles.pillarTitle}>Crewing & Logistics</h3>
              <p className={styles.pillarText}>
                Recruiting, training, deploying, and managing elite crew members globally. Ensuring high retention rates and top-tier seafaring welfare.
              </p>
              <Link href="/services#crewing" className={styles.learnMore}>
                Read More <ArrowRight size={16} />
              </Link>
            </div>

            {/* Pillar 3 */}
            <div className={styles.pillarCard}>
              <div className={styles.iconWrapper}>
                <Training size={32} />
              </div>
              <h3 className={styles.pillarTitle}>Maritime Academy</h3>
              <p className={styles.pillarText}>
                Pioneering education, cadet schemes, simulator-based workshops, and safety drills that exceed international STCW guidelines.
              </p>
              <Link href="/services#training" className={styles.learnMore}>
                Read More <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className={`${styles.ctaSection} section-padding`}>
        <div className={styles.ctaOverlay}></div>
        <div className="container">
          <div className={styles.ctaContent}>
            <ShipWheel size={48} style={{ color: "var(--color-brass)", marginBottom: "8px" }} />
            <h2 className={styles.sectionTitle}>Ready to Navigate the Future?</h2>
            <p>
              Whether you are looking for an elite ship management partner or hoping to build your career at sea, Ocearis Alliance is ready to welcome you on board.
            </p>
            <div className={styles.btnGroup}>
              <Link href="/contact" className="btn-primary">
                Contact Global Offices
              </Link>
              <Link href="/careers" className="btn-secondary" style={{ borderColor: "var(--color-white)" }}>
                View Job Vacancies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
