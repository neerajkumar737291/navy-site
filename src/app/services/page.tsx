import React from "react";
import Link from "next/link";
import {
  CargoShip,
  Crew,
  Training,
  Shield,
  ArrowRight,
} from "@/components/Icons";
import styles from "./Services.module.css";

export const metadata = {
  title: "Our Services | Ocearis Alliance Maritime Operations",
  description:
    "Comprehensive vessel management, crew logistics, STCW-certified maritime academy training, and engineering advisory.",
};

export default function ServicesPage() {
  const servicesList = [
    {
      id: "vessel-management",
      number: "01",
      icon: <CargoShip size={30} />,
      category: "Fleet Operations",
      title: "Technical & Vessel Management",
      description:
        "We provide custom full-scope vessel management solutions designed to keep your fleet operating at peak performance. Our technical managers supervise regular vessel audits, ensure class compliance, coordinate maintenance schedules, and manage shipyard periods with precision budgeting.",
      features: [
        "24/7 technical monitoring",
        "Dry-dock supervision",
        "Safety and compliance audits",
        "Procurement & supply logistics",
        "Fuel efficiency management",
        "Class & flag state approval",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1566995956590-7731f4b389ee?w=1200&auto=format&fit=crop&q=85",
    },

    {
      id: "crewing",
      number: "02",
      icon: <Crew size={30} />,
      category: "People & Logistics",
      title: "Crew Management & Logistics",
      description:
        "A ship is only as strong as the team on its bridge and in its engine room. Ocearis Alliance manages a global network of elite seafarers, sourcing the highest caliber officers and ratings. We handle payroll, union negotiations, travel logistics, and onboard welfare.",
      features: [
        "Global recruitment networks",
        "Biometric data & passport checks",
        "Wages & payroll management",
        "Union & CBA negotiations",
        "Crew travel coordination",
        "Onboard welfare systems",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1559297434-fae8a1916a79?w=1200&auto=format&fit=crop&q=85",
    },

    {
      id: "training",
      number: "03",
      icon: <Training size={30} />,
      category: "Learning & Development",
      title: "Maritime Academy & Training",
      description:
        "Safety begins with knowledge. Our state-of-the-art academy campuses offer classroom, simulator, and practical training matching the latest STCW and MLC frameworks. We run custom bridge management and heavy engine workshops for crew upgrading.",
      features: [
        "STCW mandatory training",
        "Full-mission bridge simulators",
        "Liquid cargo handling courses",
        "Cadet scholarship schemes",
        "Electronic navigation (ECDIS)",
        "Specialist offshore courses",
      ],
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1664910274597-1ade6b93d1f9?w=1200&auto=format&fit=crop&q=85",
    },

    {
      id: "advisory",
      number: "04",
      icon: <Shield size={30} />,
      category: "Technology & Strategy",
      title: "Tech & Marine Advisory",
      description:
        "Providing strategic guidance on carbon intensity index (CII) compliance, marine software integration, and salvage logistics. Our team consists of master mariners, chief engineers, and software architects who advise on decarbonization strategy.",
      features: [
        "Decarbonization pathway audits",
        "CII & EEXI compliance tracking",
        "Marine software development",
        "Vessel performance analysis",
        "Newbuild design consultancy",
        "Insurance claim surveys",
      ],
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1661512244231-ddb58f444d83?w=1200&auto=format&fit=crop&q=85",
    },
  ];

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
              Our Capabilities
              <span></span>
            </div>

            <h1>
              Our Maritime
              <em> Services</em>
            </h1>

            <p>
              Delivering safe, cost-efficient, and premium shipping
              solutions across global waters using modern fleets and
              world-class crew operations.
            </p>

          </div>
        </div>

        <div className={styles.headerBottom}>
          <span>OCEARIS ALLIANCE</span>
          <span>GLOBAL MARITIME OPERATIONS</span>
        </div>

      </section>


      {/* =====================================================
          SERVICES
      ===================================================== */}

      <section className={styles.servicesContainer}>

        <div className="container">

          <div className={styles.servicesIntro}>
            <span>END-TO-END EXPERTISE</span>

            <p>
              From vessel performance and crew welfare to advanced
              maritime training and strategic advisory, our integrated
              services are designed around one objective — keeping
              your operations moving safely and efficiently.
            </p>
          </div>


          <div className={styles.servicesList}>

            {servicesList.map((service) => (

              <article
                key={service.id}
                id={service.id}
                className={styles.serviceRow}
              >

                {/* Image */}

                <div className={styles.imageWrapper}>

                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    loading="lazy"
                  />

                  <div className={styles.imageOverlay}></div>

                  <div className={styles.imageNumber}>
                    {service.number}
                  </div>

                  <div className={styles.imageCaption}>
                    <span>OCEARIS ALLIANCE</span>
                    <span>{service.category}</span>
                  </div>

                </div>


                {/* Content */}

                <div className={styles.serviceContent}>

                  <div className={styles.serviceTop}>

                    <div className={styles.iconWrapper}>
                      {service.icon}
                    </div>

                    <span className={styles.serviceNumber}>
                      {service.number}
                    </span>

                  </div>


                  <span className={styles.serviceCategory}>
                    {service.category}
                  </span>


                  <h2 className={styles.serviceTitle}>
                    {service.title}
                  </h2>


                  <div className={styles.titleLine}></div>


                  <p className={styles.serviceText}>
                    {service.description}
                  </p>


                  <div className={styles.featuresHeader}>
                    <span>KEY CAPABILITIES</span>
                    <span></span>
                  </div>


                  <ul className={styles.featuresList}>

                    {service.features.map(
                      (feature, index) => (

                        <li
                          key={index}
                          className={styles.featureItem}
                        >
                          <span className={styles.featureCheck}>
                            ✓
                          </span>

                          <span>{feature}</span>
                        </li>

                      )
                    )}

                  </ul>


                  <Link
                    href={`/contact?service=${service.id}`}
                    className={styles.serviceLink}
                  >
                    <span>Discuss This Service</span>

                    <span className={styles.serviceArrow}>
                      <ArrowRight size={17} />
                    </span>
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          BOTTOM CTA
      ===================================================== */}

      <section className={styles.bottomCta}>

        <div className="container">

          <div className={styles.bottomCtaInner}>

            <div>
              <span>NEED A MARITIME PARTNER?</span>

              <h2>
                Let&apos;s move your
                <em> operations forward.</em>
              </h2>
            </div>

            <Link
              href="/contact"
              className={styles.bottomCtaButton}
            >
              Contact Our Team
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
