import React from "react";
import styles from "./About.module.css";

export const metadata = {
  title: "About Us | Ocearis Alliance Maritime History",
  description: "Learn about the foundation, historical milestones, and global operations of Ocearis Alliance ship management.",
};

export default function AboutPage() {
  const milestones = [
    {
      year: "2014",
      title: "Company Founded",
      text: "Ocearis Alliance is established in Singapore with a small fleet of 4 dry bulk carriers, targeting safe and regional cargo transits.",
    },
    {
      year: "2018",
      title: "Global Expansion",
      text: "Opened offices in Hong Kong, Mumbai, and London. Diversified fleet management into product tankers and cellular container ships.",
    },
    {
      year: "2020",
      title: "Maritime Academy Launch",
      text: "Inaugurated our world-class marine simulator academy, providing certified cadet programs and chief engineer refreshers.",
    },
    {
      year: "2026",
      title: "Decarbonization Initiative",
      text: "Launched the Green Horizon fleet upgrade project, aiming for 40% carbon intensity reductions in compliance with IMO goals.",
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1>About Ocearis Alliance</h1>
          <p>
            An elite crew and technical ship management partner navigating global oceans with unmatched safety standards since 2014.
          </p>
        </div>
      </section>

      {/* History and Mission blocks */}
      <section className={styles.aboutSection}>
        <div className="container">
          {/* Block 1 */}
          {/* <div className={styles.contentBlock}>
            <div className={styles.textContent}>
              <span className={styles.subtitle}>Who We Are</span>
              <h2 className={styles.title}>Global Leaders in Ship Management</h2>
              <p className={styles.text}>
                Ocearis Alliance manages a diversified fleet of over 650 vessels, including bulk carriers, product tankers, chemical gas tankers, and container ships. We operate as a trusted partner for shipowners, focused on optimizing fuel consumption, maintaining class compliance, and securing top-tier crew retention.
              </p>
              <p className={styles.text}>
                With 22 offices worldwide, we coordinate global shipyard services, port agencies, and crew logistics in major maritime hubs, operating 24 hours a day, 365 days a year.
              </p>
            </div>
            <div className={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800"
                alt="Large cargo container ship at sea"
                loading="lazy"
              />
            </div>
          </div> */}

          {/* Block 2 */}
          {/* <div className={styles.contentBlock}>
            <div className={styles.textContent}>
              <span className={styles.subtitle}>Safety First</span>
              <h2 className={styles.title}>Our Commitment to ESG & Safety</h2>
              <p className={styles.text}>
                We maintain a strict safety-first culture onboard all managed hulls. By enforcing regular safety drills, implementing zero-tolerance pollution controls, and adhering to strict international MLC and STCW guidelines, we protect our seafarers and keep the marine ecosystem safe.
              </p>
              <p className={styles.text}>
                Our decarbonization taskforce actively monitors hull efficiency, installs smart sensors, and upgrades propulsion systems to comply with the latest CII rating goals.
              </p>
            </div>
            <div className={styles.imageWrapper}>
              <img
                src="https://images.unsplash.com/photo-1507682531662-421b17ac4f81?auto=format&fit=crop&q=80&w=800"
                alt="Crew working on the ship bridge during navigation"
                loading="lazy"
              />
            </div>
          </div> */}
        </div>
      </section>

      {/* Timeline Section */}
      {/* Premium Maritime Timeline */}
<section className={`${styles.timelineSection} maritime-premium-timeline`}>
  <div className="container maritime-timeline-container">

    <div className="maritime-timeline-header">
      <span className="maritime-timeline-eyebrow">
        Our Legacy
      </span>

      <h1 className="">
        Our Journey So Far
      </h1>

      <p className="maritime-timeline-description">
        From our first voyage to a growing global maritime presence,
        every milestone reflects our commitment to excellence, safety,
        and long-term partnerships.
      </p>
    </div>

    <div className="maritime-timeline">

      <div className="maritime-timeline-line"></div>

      {milestones.map((item, idx) => (
        <div
          key={idx}
          className={`maritime-timeline-item ${
            idx % 2 === 0
              ? "maritime-timeline-left"
              : "maritime-timeline-right"
          }`}
        >
          <div className="maritime-timeline-marker">
            <span></span>
          </div>

          <div className="maritime-timeline-year">
            {item.year}
          </div>

          <div className="maritime-timeline-card">
            <div className="maritime-timeline-card-number">
              {String(idx + 1).padStart(2, "0")}
            </div>

            <div className="maritime-timeline-card-content">
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>

            <div className="maritime-timeline-card-arrow">
              →
            </div>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>
    </div>
  );
}
