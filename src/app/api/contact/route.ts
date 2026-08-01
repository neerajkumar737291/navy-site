import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { formType, fullName, email, message } = body;

    if (!fullName || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields: fullName, email, and message are mandatory." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format." },
        { status: 400 }
      );
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: "Email service is not configured. Please set SMTP_HOST, SMTP_USER, and SMTP_PASS in your environment." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const recipientEmail = formType === "careers"
      ? process.env.RECRUITMENT_EMAIL || "recruitment@Ocearis-alliance.com"
      : process.env.GENERAL_HQ_EMAIL || "general-hq@Ocearis-alliance.com";

    let subject = "New inquiry from Ocearis Alliance";
    let text = `Name: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`;
    let html = `<p><strong>Name:</strong> ${fullName}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong><br />${message.replace(/\n/g, "<br />")}</p>`;

    if (formType === "careers") {
      const { rank, experience, certifications } = body;
      subject = `Career application from ${fullName}`;
      text = `Name: ${fullName}\nEmail: ${email}\nRank: ${rank || "N/A"}\nExperience: ${experience || "N/A"}\nCertifications: ${certifications || "N/A"}\n\nMessage/Profile:\n${message}`;
      html = `
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Rank:</strong> ${rank || "N/A"}</p>
        <p><strong>Experience:</strong> ${experience || "N/A"}</p>
        <p><strong>Certifications:</strong> ${certifications || "N/A"}</p>
        <p><strong>Message/Profile:</strong><br />${message.replace(/\n/g, "<br />")}</p>
      `;
    } else {
      const { subject: inquirySubject, inquiryType } = body;
      subject = inquirySubject ? `[${inquiryType || "Inquiry"}] ${inquirySubject}` : subject;
      text = `Name: ${fullName}\nEmail: ${email}\nInquiry Type: ${inquiryType || "N/A"}\n\nMessage:\n${message}`;
      html = `<p><strong>Name:</strong> ${fullName}</p><p><strong>Email:</strong> ${email}</p><p><strong>Inquiry Type:</strong> ${inquiryType || "N/A"}</p><p><strong>Message:</strong><br />${message.replace(/\n/g, "<br />")}</p>`;
    }

    await transporter.sendMail({
      from: `"Ocearis Alliance" <${smtpUser}>`,
      to: recipientEmail,
      subject,
      text,
      html,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Your submission has been successfully processed and dispatched.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email dispatch failed", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "An error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}
