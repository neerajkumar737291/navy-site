import React from "react";
import Image from "next/image";
import { CargoShip, Crew, Training, Shield } from "@/components/Icons";
import styles from "./Services.module.css";

export const metadata = {
  title: "Our Services | Ocearis Alliance Maritime Operations",
  description: "Comprehensive vessel management, crew logistics, STCW-certified maritime academy training, and engineering advisory.",
};

export default function ServicesPage() {
  const servicesList = [
    {
      id: "vessel-management",
      icon: <CargoShip size={28} />,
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
      imageUrl: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "crewing",
      icon: <Crew size={28} />,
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
      imageUrl: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "training",
      icon: <Training size={28} />,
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
      imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: "advisory",
      icon: <Shield size={28} />,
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
      imageUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1>Our Maritime Services</h1>
          <p>
            Delivering safe, cost-efficient, and premium shipping solutions across global waters using modern fleets and world-class crew operations.
          </p>
        </div>
      </section>

      {/* Services List Details */}
      <section className={styles.servicesContainer}>
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "100px" }}>
            {servicesList.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className={styles.serviceRow}
              >
                {/* Service Details */}
                <div className={styles.serviceContent}>
                  <div className={styles.iconWrapper}>{service.icon}</div>
                  <h2 className={styles.serviceTitle}>{service.title}</h2>
                  <p className={styles.serviceText}>{service.description}</p>
                  <ul className={styles.featuresList}>
                    {service.features.map((feature, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        <span className={styles.bullet}></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Service Image */}
                <div className={styles.imageWrapper}>
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
