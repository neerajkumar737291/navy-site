import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShipWheel,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "./Icons";
import styles from "./Footer.module.css";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>

      {/* Decorative background */}
      <div className={styles.backgroundGlow}></div>
      <div className={styles.backgroundGrid}></div>

      <div className={`${styles.footerContainer} container`}>

        {/* =====================================================
            MAIN FOOTER
        ===================================================== */}

        <div className={styles.footerGrid}>

          {/* Brand */}
          <div className={styles.brandColumn}>

            <Link href="/" className={styles.logo}>
            <Image src="/navy-logo-updated.png" alt="" width={100} height={60} priority />

              <span className={styles.logoText}>
                <span className={styles.logoName}>
                  OCEARIS
                </span>

                <span className={styles.logoSub}>
                  ALLIANCE
                </span>
              </span>
            </Link>

            <p className={styles.description}>
              Leading the global maritime industry with elite vessel
              management, crew logistics, training, and technical
              support services.
            </p>

            <div className={styles.brandLine}></div>

            <span className={styles.established}>
              Sailing with excellence since 2014
            </span>

          </div>


          {/* Company */}
          <div className={styles.linkColumn}>

            <div className={styles.columnHeading}>
              <span>01</span>
              <h3>Company</h3>
            </div>

            <ul className={styles.linksList}>

              <li>
                <Link href="/about">
                  <span>About Us</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

              <li>
                <Link href="/news">
                  <span>News & Insights</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

              <li>
                <Link href="/careers">
                  <span>Careers</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

              <li>
                <Link href="/contact">
                  <span>Contact</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

            </ul>

          </div>


          {/* Services */}
          <div className={styles.linkColumn}>

            <div className={styles.columnHeading}>
              <span>02</span>
              <h3>Services</h3>
            </div>

            <ul className={styles.linksList}>

              <li>
                <Link href="/services#vessel-management">
                  <span>Ship Management</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

              <li>
                <Link href="/services#crewing">
                  <span>Crew Operations</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

              <li>
                <Link href="/services#training">
                  <span>Marine Academy</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

              <li>
                <Link href="/services#advisory">
                  <span>Advisory & Tech</span>
                  <ArrowRight size={14} />
                </Link>
              </li>

            </ul>

          </div>


          {/* Global HQ */}
          <div className={styles.contactColumn}>

            <div className={styles.columnHeading}>
              <span>03</span>
              <h3>Global HQ</h3>
            </div>

            <div className={styles.contactList}>

              <div className={styles.contactItem}>

                <div className={styles.contactIcon}>
                  <MapPin size={17} />
                </div>

                <div>
                  <span className={styles.contactLabel}>
                    Headquarters
                  </span>

                  <p>
                    80 Raffles Place, #32-01
                    <br />
                    UOB Plaza, Singapore 048624
                  </p>
                </div>

              </div>


              <div className={styles.contactItem}>

                <div className={styles.contactIcon}>
                  <Phone size={17} />
                </div>

                <div>
                  <span className={styles.contactLabel}>
                    Global Office
                  </span>

                  <a href="tel:+6567890123">
                    +1(514) 309-7768
                  </a>
                </div>

              </div>


              <div className={styles.contactItem}>

                <div className={styles.contactIcon}>
                  <Mail size={17} />
                </div>

                <div>
                  <span className={styles.contactLabel}>
                    Email
                  </span>

                  <a href="mailto:careers@ocearismarine.com">
                    careers@ocearismarine.com
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* =====================================================
            MARITIME STATEMENT
        ===================================================== */}

        <div className={styles.footerStatement}>

          <div className={styles.statementLine}></div>

          <div className={styles.statementContent}>
            <ShipWheel size={20} />
            <span>
              GLOBAL MARITIME EXCELLENCE
            </span>
          </div>

          <div className={styles.statementLine}></div>

        </div>


        {/* =====================================================
            BOTTOM BAR
        ===================================================== */}

        <div className={styles.footerBottom}>

          <p>
            © {currentYear} Ocearis Alliance.
            <span> All rights reserved.</span>
          </p>

          <div className={styles.bottomLinks}>

            <Link href="/sitemap">
              Sitemap
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;