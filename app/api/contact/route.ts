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

// VERIFY THE TURNSTILE TOKEN WITH CLOUDFLARE
async function verifyTurnstile(token: string, remoteIp?: string) {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    console.error("Turnstile secret key is missing.");
    return false;
  }

  try {
    const formData = new FormData();

    formData.append("secret", secretKey);
    formData.append("response", token);

    if (remoteIp) {
      formData.append("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData,
      },
    );

    if (!response.ok) return false;

    const result = await response.json();

    return result.success === true;
  } catch (error) {
    console.error("Turnstile verification error:", error);
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, company, interest, message, turnstileToken } = body;

    // CHECK REQUIRED FIELDS
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof company !== "string" ||
      typeof interest !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !company.trim() ||
      !interest ||
      !message.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 },
      );
    }

    // CHECK EMAIL FORMAT
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    // CHECK FIELD LENGTHS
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

    // CHECK INTEREST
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

    // CHECK ENVIRONMENT VARIABLES
    if (
      !process.env.RESEND_API_KEY ||
      !process.env.CONTACT_EMAIL ||
      !process.env.TURNSTILE_SECRET_KEY
    ) {
      console.error("Contact form environment variables are missing.");

      return NextResponse.json(
        { success: false, message: "Contact service is not configured." },
        { status: 500 },
      );
    }

    // VERIFY TURNSTILE BEFORE SENDING THE EMAIL
    if (typeof turnstileToken !== "string" || !turnstileToken.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete the security verification.",
        },
        { status: 400 },
      );
    }

    const forwardedFor = request.headers.get("x-forwarded-for");
    const remoteIp = forwardedFor?.split(",")[0]?.trim();

    const isHuman = await verifyTurnstile(turnstileToken, remoteIp);

    if (!isHuman) {
      return NextResponse.json(
        {
          success: false,
          message: "Security verification failed. Please try again.",
        },
        { status: 403 },
      );
    }

    // PREPARE SAFE EMAIL CONTENT
    const safeName = escapeHtml(name.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeCompany = escapeHtml(company.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, "<br />");

    // SEND EMAIL THROUGH RESEND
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
