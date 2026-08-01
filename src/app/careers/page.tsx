"use client";

import React, { useState } from "react";
import { ArrowRight } from "@/components/Icons";
import styles from "./Careers.module.css";

export default function CareersPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    rank: "Deck Cadet",
    experience: "",
    certifications: "",
    message: "",
  });

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "loading", message: "Sending application details..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "careers",
          ...formData,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          message: "Application submitted successfully! Your details have been dispatched to our recruitment department.",
        });
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          rank: "Deck Cadet",
          experience: "",
          certifications: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Submission failed. Please try again.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Network error occurred. Please check your connection.",
      });
    }
  };

  const vacancies = [
    {
      title: "Chief Engineer",
      vessel: "LNG / LPG Tankers",
      location: "Offshore",
      description: "Minimum 24 months sea time in rank on large LNG carriers. Must hold unlimited class 1 license, gas endorsement, and high voltage certification.",
    },
    {
      title: "Second Officer",
      vessel: "Capesize Dry Bulk",
      location: "Offshore",
      description: "Required for a modern fleet of capesize dry bulk carriers. ECDIS type-specific training and active US Visa preferred.",
    },
    {
      title: "Technical Superintendent",
      vessel: "Shore Office",
      location: "Singapore / Mumbai",
      description: "Sailing background as Chief Engineer or Second Engineer required. Strong budget oversight and dry-dock management experience preferred.",
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1>Careers at Sea & Shore</h1>
          <p>
            Build your professional future with Ocearis Alliance. We offer premium safety cultures, modern hulls, and clear career upgrade paths.
          </p>
        </div>
      </section>

      {/* Careers Section */}
      <section className={styles.careersSection}>
        <div className="container">
          {/* Vacancies */}
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>Opportunities</span>
            <h2 className={styles.sectionTitle}>Current Open Vacancies</h2>
          </div>
          <div className={styles.positionsGrid}>
            {vacancies.map((vac, idx) => (
              <div key={idx} className={styles.positionCard}>
                <div className={styles.posMeta}>
                  <span>{vac.vessel}</span>
                  <span>{vac.location}</span>
                </div>
                <h3 className={styles.posTitle}>{vac.title}</h3>
                <p className={styles.posDescription}>{vac.description}</p>
              </div>
            ))}
          </div>

          {/* Application Form */}
          <div className={styles.sectionHeader} style={{ marginTop: "60px" }}>
            <span className={styles.sectionSubtitle}>Apply Now</span>
            <h2 className={styles.sectionTitle}>Submit Maritime Application</h2>
          </div>

          <div className={styles.formContainer}>
            {status.type === "success" && (
              <div className={styles.successAlert}>
                <div className={styles.successTitle}>Application Logged</div>
                <p className={styles.successText}>{status.message}</p>
              </div>
            )}

            {status.type === "error" && (
              <div className={styles.errorAlert}>
                <p>{status.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                {/* Full Name */}
                <div className={styles.formGroup}>
                  <label htmlFor="fullName" className={styles.label}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.label}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="john.doe@seafarer.com"
                  />
                </div>

                {/* Phone */}
                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Applied Rank */}
                <div className={styles.formGroup}>
                  <label htmlFor="rank" className={styles.label}>
                    Desired Rank / Position
                  </label>
                  <select
                    name="rank"
                    id="rank"
                    value={formData.rank}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="Deck Cadet">Deck Cadet</option>
                    <option value="Engine Cadet">Engine Cadet</option>
                    <option value="Third Officer">Third Officer</option>
                    <option value="Second Officer">Second Officer</option>
                    <option value="Chief Officer">Chief Officer</option>
                    <option value="Master Mariner">Master Mariner</option>
                    <option value="Chief Engineer">Chief Engineer</option>
                    <option value="Second Engineer">Second Engineer</option>
                    <option value="Shore Superintendent">Shore Superintendent</option>
                  </select>
                </div>

                {/* Experience */}
                <div className={styles.formGroup}>
                  <label htmlFor="experience" className={styles.label}>
                    Sea Experience (Years/Months)
                  </label>
                  <input
                    type="text"
                    name="experience"
                    id="experience"
                    required
                    value={formData.experience}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="e.g. 2 Years on VLCCs"
                  />
                </div>

                {/* Certifications */}
                <div className={styles.formGroup}>
                  <label htmlFor="certifications" className={styles.label}>
                    Key COP / CoC Certifications
                  </label>
                  <input
                    type="text"
                    name="certifications"
                    id="certifications"
                    required
                    value={formData.certifications}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="e.g. STCW, HUET, Liquid Cargo"
                  />
                </div>

                {/* Cover Message */}
                <div className={styles.formGroupFull}>
                  <label htmlFor="message" className={styles.label}>
                    Introduction & Cover Note
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className={styles.textarea}
                    placeholder="Describe your previous ship types, engine KW models, or technical experience..."
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={status.type === "loading"}
                className="btn-primary styles.submitBtn"
                style={{ width: "100%", justifyContent: "center" }}
              >
                {status.type === "loading" ? "Submitting details..." : "Submit Marine Profile"}
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
