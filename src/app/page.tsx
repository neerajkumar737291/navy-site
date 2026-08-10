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
  Shield,
  Globe,
} from "@/components/Icons";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        {/* <div className={styles.heroOverlay}></div> */}
        <div className="container">
          <div className={`${styles.heroContent} animate-fade-in`}>
            <div className={styles.subtitle}>
              {/* <Anchor size={18} /> */}
              {/* <span>Sailing with Precision, Leading with Integrity</span> */}
            </div>
            <h1 className={styles.title}>
              {/* <span>Ocearis{"  "}</span> */}
              {/* Global Maritime  */}
              {/* <span>Excellence</span> & Ship Management */}
            </h1>
            {/* <p className={styles.description}>
              We are a premier global maritime logistics and vessel management provider. Combining legacy experience with cutting-edge technology to navigate the global oceans safely.
            </p> */}
            {/* <div className={styles.btnGroup}>
              <Link href="/services" className="btn-primary">
                Explore Our Services <ArrowRight size={18} />
              </Link>
              <Link href="/careers" className="btn-secondary">
                Join Our Fleet
              </Link>
            </div> */}
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIconWrapper}>
                <CargoShip size={28} />
              </div>
              <div className={styles.statNumber}>650+</div>
              <div className={styles.statLabel}>Vessels Managed</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIconWrapper}>
                <Crew size={28} />
              </div>
              <div className={styles.statNumber}>28,000+</div>
              <div className={styles.statLabel}>Active Seafarers</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIconWrapper}>
                <Shield size={28} />
              </div>
              <div className={styles.statNumber}>120M+</div>
              <div className={styles.statLabel}>Safe Man-Hours</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIconWrapper}>
                <Globe size={28} />
              </div>
              <div className={styles.statNumber}>22</div>
              <div className={styles.statLabel}>Global Offices</div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Pillars */}
      <section className={`${styles.pillarsSection} ocearis-operations-section`}>
  <div className="container ocearis-operations-container">

    {/* Header */}
    <div className="ocearis-operations-header">
      <div className="ocearis-operations-eyebrow">
        <span></span>
        What We Do
        <span></span>
      </div>

      <h2 className="ocearis-operations-title">
        <em>Our Core Maritime</em>
        <em> Operations</em>
      </h2>

      <p className="ocearis-operations-description">
        Providing comprehensive, premium end-to-end maritime solutions
        across the globe with complete safety compliance.
      </p>
    </div>


    {/* Operations */}
    <div className="ocearis-operations-grid">

      {/* Card 01 */}
      <div className="ocearis-operation-card">

        <div className="ocearis-operation-top">
          <span className="ocearis-operation-number">01</span>

          <div className="ocearis-operation-icon">
            <CargoShip size={30} />
          </div>
        </div>

        <div className="ocearis-operation-content">
          <span className="ocearis-operation-label">
            Fleet Operations
          </span>

          <h3>Vessel Management</h3>

          <p>
            Complete technical, operational, and financial management
            of various vessel types, ensuring maximal compliance and
            efficiency at sea.
          </p>
        </div>

        <div className="ocearis-operation-watermark">
          01
        </div>

      </div>


      {/* Card 02 */}
      <div className="ocearis-operation-card ocearis-operation-featured">

        <div className="ocearis-operation-top">
          <span className="ocearis-operation-number">02</span>

          <div className="ocearis-operation-icon">
            <Crew size={30} />
          </div>
        </div>

        <div className="ocearis-operation-content">
          <span className="ocearis-operation-label">
            People & Logistics
          </span>

          <h3>Crewing & Logistics</h3>

          <p>
            Recruiting, training, deploying, and managing elite crew
            members globally. Ensuring high retention rates and
            top-tier seafaring welfare.
          </p>
        </div>


        <div className="ocearis-operation-watermark">
          02
        </div>

      </div>


      {/* Card 03 */}
      <div className="ocearis-operation-card">

        <div className="ocearis-operation-top">
          <span className="ocearis-operation-number">03</span>

          <div className="ocearis-operation-icon">
            <Training size={30} />
          </div>
        </div>

        <div className="ocearis-operation-content">
          <span className="ocearis-operation-label">
            Learning & Development
          </span>

          <h3>Maritime Academy</h3>

          <p>
            Pioneering education, cadet schemes, simulator-based
            workshops, and safety drills that exceed international
            STCW guidelines.
          </p>
        </div>

        <div className="ocearis-operation-watermark">
          03
        </div>

      </div>

    </div>

  </div>
</section>

      {/* Call To Action */}
      {/* Premium Maritime CTA */}
<section className={`${styles.ctaSection} ocearis-premium-cta`}>
  <div className="ocearis-cta-bg"></div>
  <div className="ocearis-cta-overlay"></div>

  <div className="container ocearis-cta-container">
    <div className="ocearis-cta-content">

      <div className="ocearis-cta-icon">
        <ShipWheel size={42} />
      </div>

      <span className="ocearis-cta-eyebrow">
        Your Next Voyage Starts Here
      </span>

      <h1 className="">
        Ready to Navigate
        <span> the Future?</span>
      </h1>

      <div className="ocearis-cta-line"></div>

      <p className="ocearis-cta-description">
        Whether you are looking for an elite ship management partner
        or hoping to build your career at sea, Ocearis Alliance is
        ready to welcome you on board.
      </p>

      <div className="ocearis-cta-actions">

        <Link
          href="/contact"
          className="ocearis-cta-primary"
        >
          <span>Contact Global Offices</span>
          <span className="ocearis-cta-arrow">→</span>
        </Link>

        <Link
          href="/careers"
          className="ocearis-cta-secondary"
        >
          <span>View Job Vacancies</span>
          <span className="ocearis-cta-arrow">→</span>
        </Link>

      </div>

    </div>

    {/* Decorative nautical element */}
    <div className="ocearis-cta-compass">
      <div className="ocearis-compass-ring"></div>
      <div className="ocearis-compass-ring ocearis-compass-ring-inner"></div>
      <span>N</span>
      <span>E</span>
      <span>S</span>
      <span>W</span>
      <div className="ocearis-compass-needle"></div>
    </div>

  </div>

  <div className="ocearis-cta-bottom">
    <span>OCEARIS ALLIANCE</span>
    <span className="ocearis-cta-bottom-line"></span>
    <span>GLOBAL MARITIME EXCELLENCE</span>
  </div>
</section>
    </div>
  );
}
