// app/api/contact/route.js
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Nodemailer کو Edge پر نہ چلائیں
export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, message } = body || {};

    // Basic validation
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    // Gmail SMTP transporter (App Password لازمی)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    const html = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message}</p>
    `;

    const info = await transporter.sendMail({
      from: `"Contact Form" <${email}>`,
      to: `honeyansari917@gmail.com`,
      replyTo: email,
      subject: `New Message from ${firstName} ${lastName}`,
      html,
    });

    return NextResponse.json({
      message: "Email sent successfully",
      id: info.messageId,
    });
  } catch (error) {
    console.error("MAIL_ERROR:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
