"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "./Icons";
import styles from "./Navbar.module.css";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = [
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "News & Insights", path: "/news" },
    { name: "Careers", path: "/careers" },
  ];

  const handleMobileClick = () => {
    setMobileOpen(false);
  };

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <nav
      className={`${styles.navbar} ${
        scrolled ? styles.scrolled : ""
      } ${mobileOpen ? styles.menuActive : ""}`}
    >
      <div className={`${styles.navContainer} container`}>

        {/* Brand */}
        <Link
          href="/"
          className={styles.brand}
          onClick={handleMobileClick}
          aria-label="Ocearis Alliance Home"
        >
            <Image src="/navy-logo-updated.png" alt="" width={100} height={60} priority />

          <span className={styles.brandText}>
            <span className={styles.brandName}>OCEARIS</span>
            <span className={styles.brandSub}>
             Marine Services
            </span>
          </span>
        </Link>


        {/* Desktop Navigation */}
        <div className={styles.desktopNavigation}>

          <ul className={styles.navLinks}>
            <li>
              <Link
                href="/"
                className={`${styles.navLink} ${
                  pathname === "/" ? styles.activeLink : ""
                }`}
              >
                Home
              </Link>
            </li>

            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`${styles.navLink} ${
                    isActive(item.path)
                      ? styles.activeLink
                      : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className={styles.contactBtn}
          >
            <span>Contact Us</span>
            <span className={styles.contactArrow}>↗</span>
          </Link>

        </div>


        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
        >
          <Menu size={27} strokeWidth={1.7} />
        </button>


        {/* Mobile Navigation */}
        <div
          className={`${styles.mobileMenu} ${
            mobileOpen ? styles.mobileMenuOpen : ""
          }`}
        >

          <div className={styles.mobileMenuTop}>

            <Link
              href="/"
              className={styles.mobileBrand}
              onClick={handleMobileClick}
            >
              <span className={styles.brandIcon}>
                <Image src="/navy-logo-updated.png" alt="" width={28} height={28} />
              </span>

              <span className={styles.brandText}>
                <span className={styles.brandName}>
                  OCEARIS
                </span>

                <span className={styles.brandSub}>
                  ALLIANCE
                </span>
              </span>
            </Link>

            <button
              className={styles.mobileClose}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={27} strokeWidth={1.7} />
            </button>

          </div>


          <div className={styles.mobileNavigation}>

            <span className={styles.mobileNavigationLabel}>
              Navigation
            </span>

            <Link
              href="/"
              onClick={handleMobileClick}
              className={`${styles.mobileNavLink} ${
                pathname === "/"
                  ? styles.mobileActiveLink
                  : ""
              }`}
            >
              <span>01</span>
              Home
            </Link>

            {navItems.map((item, index) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={handleMobileClick}
                className={`${styles.mobileNavLink} ${
                  isActive(item.path)
                    ? styles.mobileActiveLink
                    : ""
                }`}
              >
                <span>
                  {String(index + 2).padStart(2, "0")}
                </span>

                {item.name}
              </Link>
            ))}

          </div>


          <div className={styles.mobileMenuBottom}>

            <Link
              href="/contact"
              className={styles.mobileContactBtn}
              onClick={handleMobileClick}
            >
              <span>Contact Global Offices</span>
              <span>↗</span>
            </Link>

            <div className={styles.mobileFooterText}>
              <span>OCEARIS ALLIANCE</span>
              <span>GLOBAL MARITIME EXCELLENCE</span>
            </div>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;
