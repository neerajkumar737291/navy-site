"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight } from "@/components/Icons";
import styles from "./Contact.module.css";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    inquiryType: "Vessel Management",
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
    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          ...formData,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus({
          type: "success",
          message: "Thank you! Your message has been sent successfully. Our team will review your inquiry and get back to you shortly.",
        });
        setFormData({
          fullName: "",
          email: "",
          subject: "",
          inquiryType: "Vessel Management",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Failed to connect to the server. Please check your connection.",
      });
    }
  };

  const offices: {
    name?: string;
    address: string;
    phone: string;
    email: string;
  }[] = [
    {
      name: "Singapore HQ",
      address: "80 Raffles Place, #32-01 UOB Plaza, Singapore 048624",
      phone: "+65 6789 0123",
      email: "hq@ocearismarine.com",
    },
    {
      name: "Malaysia Office",
      address: "Level 12, Menara Maxis, Kuala Lumpur City Centre, 50088 Kuala Lumpur, Malaysia",
      phone: "+60 3-2170 5588",
      email: "malaysia@ocearismarine.com",
    },
    {
      name: "Bengaluru Office",
      address: "40, 17th Main Rd, KHB Colony, 6th Block, Koramangala, Bengaluru, Karnataka 560095",
      phone: "+91 80 4123 5566",
      email: "careers@ocearismarine.com",
    },
  ];

  return (
    <div>
      {/* Header Banner */}
      <section className={styles.header}>
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Connect with our technical managers, recruitment officers, and marine superintendents across our global network.
          </p>
        </div>
      </section>

      {/* Grid container for contact details and form */}
      <section className={styles.contactSection}>
        <div className="container">
          <div className={styles.contactGrid}>
            
            {/* Left Column: Office info & SVG map */}
            <div className={styles.infoColumn}>
              {/* SVG Map Graphic */}
              <div className={styles.mapWrapper}>
                <div className={styles.mapTitle}>Our Global Footprint</div>
                
                {/* Custom Inline SVG Vector Map of Earth outlines (simplified) */}
                <svg
                  viewBox="0 0 1000 480"
                  className={styles.svgMap}
                  fill="none"
                  stroke="rgba(27, 59, 95, 0.4)"
                  strokeWidth="1.5"
                >
                  {/* Continental paths (simplified abstract nodes to look sci-fi premium) */}
                  {/* North America */}
                  <path d="M100 80h80l40 40-20 60h-60l-40-40z" fill="rgba(13, 27, 46, 0.4)" />
                  {/* South America */}
                  <path d="M220 220l50 50-20 120-60-60z" fill="rgba(13, 27, 46, 0.4)" />
                  {/* Europe & Africa */}
                  <path d="M440 60h100l30 50-20 80h-60l-30-30z M450 200h80l20 100-40 100h-40l-20-80z" fill="rgba(13, 27, 46, 0.4)" />
                  {/* Asia & Australia */}
                  <path d="M580 40h220l40 80-60 100h-120z M750 300l80 10-20 80h-60z" fill="rgba(13, 27, 46, 0.4)" />
                  
                  {/* Connection lines for shipping channels */}
                  <path
                    d="M480 90Q580 230 700 170 M700 170Q800 240 760 330 M480 90Q300 120 180 100"
                    stroke="rgba(212, 175, 55, 0.15)"
                    strokeDasharray="4,4"
                  />
                  
                  {/* Pulsing Dots representing London, Mumbai, Singapore offices */}
                  {/* London (cx=480, cy=90) */}
                  <circle cx="480" cy="90" r="5" className={styles.mapDot} />
                  {/* Mumbai (cx=670, cy=185) */}
                  <circle cx="670" cy="185" r="5" className={styles.mapDot} />
                  {/* Singapore (cx=700, cy=220) */}
                  <circle cx="700" cy="220" r="5" className={styles.mapDot} />
                </svg>
              </div>

              {/* Office Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {offices.map((office, idx) => (
                  <div key={idx} className={styles.officeCard}>
                    {office.name && (
                      <h3 className={styles.officeName}>{office.name}</h3>
                    )}
                    
                    <div className={styles.detailRow}>
                      <MapPin size={18} />
                      <span>{office.address}</span>
                    </div>
                    
                    {/* <div className={styles.detailRow}>
                      <Phone size={18} />
                      <span>{office.phone}</span>
                    </div> */}
                    
                    {/* <div className={styles.detailRow}>
                      <Mail size={18} />
                      <span>{office.email}</span>
                    </div> */}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className={styles.formColumn}>
              {status.type === "success" && (
                <div className={styles.successAlert}>
                  <div className={styles.successTitle}>Message Dispatched</div>
                  <p>{status.message}</p>
                </div>
              )}

              {status.type === "error" && (
                <div className={styles.errorAlert}>
                  <p>{status.message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* Full Name */}
                <div className={styles.formGroup}>
                  <label htmlFor="fullName" className={styles.label}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="Full Name"
                  />
                </div>

                {/* Email Address */}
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
                    placeholder="name@company.com"
                  />
                </div>

                {/* Inquiry Type */}
                <div className={styles.formGroup}>
                  <label htmlFor="inquiryType" className={styles.label}>
                    Inquiry Type
                  </label>
                  <select
                    name="inquiryType"
                    id="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="Vessel Management">Vessel Management</option>
                    <option value="Crewing Operations">Crewing Operations</option>
                    <option value="Training Academy">Training Academy</option>
                    <option value="Media & Press">Media & Press</option>
                    <option value="Careers at Sea">Careers at Sea</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                {/* Subject */}
                <div className={styles.formGroup}>
                  <label htmlFor="subject" className={styles.label}>
                    Inquiry Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className={styles.input}
                    placeholder="Subject heading"
                  />
                </div>

                {/* Message */}
                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.label}>
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className={styles.textarea}
                    placeholder="Describe your requirements, fleet size, or details..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status.type === "loading"}
                  className="btn-primary"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  {status.type === "loading" ? "Dispatching mail..." : "Submit Inquiry"}
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
