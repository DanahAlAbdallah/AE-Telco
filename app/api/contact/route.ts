
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, company, interest, message } = body;

    if (
      !name?.trim() ||
      !email?.trim() ||
      !company?.trim() ||
      !interest ||
      !message?.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      company.length > 150 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "One or more fields are too long." },
        { status: 400 },
      );
    }

    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_EMAIL) {
      console.error("Contact form environment variables are missing.");

      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 },
      );
    }

    const interestLabels: Record<string, string> = {
      operator: "Mobile operator",
      wholesale: "Wholesale partner",
      business: "Business",
      other: "Other",
    };

    const interestLabel = interestLabels[interest];

    if (!interestLabel) {
      return NextResponse.json(
        { success: false, message: "Please select a valid interest." },
        { status: 400 },
      );
    }

    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = escapeHtml(company.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: "AE Telco Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL],
      replyTo: email.trim(),
      subject: `New ${interestLabel} inquiry from ${name.trim()}`,
      html: `
        <h2>New Website Inquiry</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Interested in:</strong> ${interestLabel}</p>
        <hr />
        <h3>Message</h3>
        <p>${safeMessage}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { success: false, message: "Unable to send your message." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your message has been sent successfully!",
      id: data?.id,
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
