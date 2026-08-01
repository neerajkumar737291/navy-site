"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShipWheel, Menu, X } from "./Icons";
import styles from "./Navbar.module.css";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "People", path: "/people" },
    { name: "News & Insights", path: "/news" },
    { name: "Careers", path: "/careers" },
  ];

  const handleMobileClick = () => {
    setMobileOpen(false);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`${styles.navContainer} container`}>
        <Link href="/" className={styles.logo} onClick={handleMobileClick}>
          <img src="/navy-logo.jpeg" alt="Ocearis Logo" className={styles.logoImg} />
          <span>Ocearis</span>
        </Link>

        {/* Desktop Menu */}
        <ul className={styles.navLinks}>
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`${styles.navLink} ${
                    isActive ? styles.activeLink : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact">
              <button className={styles.contactBtn}>Contact Us</button>
            </Link>
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className={styles.mobileToggle}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Navigation Menu"
          id="mobile-nav-toggle-btn"
        >
          <Menu size={28} />
        </button>

        {/* Mobile Drawer Menu */}
        <ul
          className={`${styles.mobileMenu} ${
            mobileOpen ? styles.mobileMenuOpen : ""
          }`}
        >
          <button
            className={styles.mobileClose}
            onClick={() => setMobileOpen(false)}
            aria-label="Close Navigation Menu"
            id="mobile-nav-close-btn"
          >
            <X size={28} />
          </button>
          
          <li>
            <Link href="/" className={styles.navLink} onClick={handleMobileClick}>
              Home
            </Link>
          </li>
          {navItems.map((item) => {
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={styles.navLink}
                  onClick={handleMobileClick}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
          <li>
            <Link href="/contact" onClick={handleMobileClick}>
              <button className={styles.contactBtn}>Contact Us</button>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
