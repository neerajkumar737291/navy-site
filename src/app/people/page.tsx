import React from "react";
import { Shield, Crew, Training } from "@/components/Icons";
import styles from "./People.module.css";

export const metadata = {
  title: "Our People | Ocearis Alliance Leadership & Seafarers",
  description: "Meet the executive team driving maritime safety, cadet development, and vessel performance, and explore our core seafaring values.",
};

export default function PeoplePage() {
  const leadership = [
    {
      name: "Capt. Alistair Vance",
      role: "Chief Executive Officer",
      bio: "Over 30 years of maritime experience. Formerly a Master Mariner commanding VLCC fleets, Alistair leads global strategy with a deep commitment to seafarer safety.",
      imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Elena Rostova",
      role: "Chief Operating Officer",
      bio: "Elena oversees vessel technical management, global port agency coordination, and decarbonization implementation programs across our entire managed fleet.",
      imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Capt. Rajesh Nair",
      role: "Director of Crew Operations",
      bio: "Rajesh commands crew logistics, onboarding welfare, and training audits, managing relationships with 28,000+ active sailors worldwide.",
      imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    },
    {
      name: "Dr. Chloe Mercer",
      role: "Dean of Training Academy",
      bio: "A specialist in simulator-based human-factor safety research, Dr. Mercer leads educational frameworks for our 2,000+ active cadets.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    },
  ];

  const values = [
    {
      icon: <Shield size={36} />,
      title: "Safety First, Always",
      text: "We target zero injuries and zero spills. Our rigorous onboard safety reporting systems empower crew members to challenge risks immediately.",
    },
    {
      icon: <Crew size={36} />,
      title: "Seafarer Welfare",
      text: "Mental and physical health are vital. We provide mental health support hotlines, state-of-the-art gym facilities, and premium onboard food allowances.",
    },
    {
      icon: <Training size={36} />,
      title: "Continuous Education",
      text: "We believe in career upgrades. From cadet schemes to advanced master training, we fund educational pathways for all onshore and offshore staff.",
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1>Our People</h1>
          <p>
            The foundation of our success. A combined force of 28,000+ seafarers and onshore professionals navigating ocean logistics with absolute safety.
          </p>
        </div>
      </section>

      {/* Core Values Section */}
      <section className={styles.valuesSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Corporate Values</span>
            <h2 className={styles.sectionTitle}>What Governs Us</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((val, idx) => (
              <div key={idx} className={styles.valueCard}>
                <div className={styles.valueIcon}>{val.icon}</div>
                <h3 className={styles.valueTitle}>{val.title}</h3>
                <p className={styles.valueText}>{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Leadership Team */}
      <section className={styles.leadershipSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Leadership</span>
            <h2 className={styles.sectionTitle}>Meet The Executive Team</h2>
          </div>
          <div className={styles.teamGrid}>
            {leadership.map((member, idx) => (
              <div key={idx} className={styles.memberCard}>
                <div className={styles.memberImage}>
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    loading="lazy"
                  />
                </div>
                <div className={styles.memberInfo}>
                  <h3 className={styles.memberName}>{member.name}</h3>
                  <div className={styles.memberRole}>{member.role}</div>
                  <p className={styles.memberBio}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
