import React from "react";
import Link from "next/link";
import { ShipWheel, Mail, Phone, MapPin } from "./Icons";
import styles from "./Footer.module.css";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Info */}
          <div className={styles.colBrand}>
            <div className={styles.logo}>
              <ShipWheel size={32} className={styles.logoIcon} />
              <span>Ocearis</span>
            </div>
            <p className={styles.description}>
              Leading the global maritime industry with elite vessel management, crew logistics, training, and technical support services. Sailing with excellence since 1995.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={styles.title}>Company</h3>
            <ul className={styles.linksList}>
              <li className={styles.linkItem}>
                <Link href="/about">About Us</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/people">Our People</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/news">News & Insights</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/careers">Careers</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className={styles.title}>Services</h3>
            <ul className={styles.linksList}>
              <li className={styles.linkItem}>
                <Link href="/services#vessel-management">Ship Management</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/services#crewing">Crew Operations</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/services#training">Marine Academy</Link>
              </li>
              <li className={styles.linkItem}>
                <Link href="/services#advisory">Advisory & Tech</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className={styles.colContact}>
            <h3 className={styles.title}>Global HQ</h3>
            <div className={styles.contactItem}>
              <MapPin size={18} />
              <span>
                40, 17th Main Rd, KHB Colony, <br />
                6th Block, Koramangala,<br />
                Bengaluru, Karnataka 560095
              </span>
            </div>
            <div className={styles.contactItem}>
              <Phone size={18} />
              <span>+65 6789 0123</span>
            </div>
            <div className={styles.contactItem}>
              <Mail size={18} />
              <span>contact@Ocearis-alliance.com</span>
            </div>
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.footerBottom}>
          <p>&copy; {currentYear} Ocearis Alliance. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
