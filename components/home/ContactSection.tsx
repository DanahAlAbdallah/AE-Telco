
"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    interest: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [widgetKey, setWidgetKey] = useState(0);

  // FORM VALIDATION
  function validateForm() {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your business email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.company.trim()) {
      newErrors.company = "Please enter your company name.";
    }

    if (!formData.interest) {
      newErrors.interest = "Please select an option.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // RESET FIELD ERRORS
  function handleFieldChange(field: string, value: string) {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  }

  // RESET TURNSTILE WIDGET
  function resetTurnstile() {
    setTurnstileToken("");
    setWidgetKey((prev) => prev + 1);
  }

  // SUBMIT CONTACT FORM
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) return;

    if (!turnstileToken) {
      setSubmitError("Please complete the security verification.");
      return;
    }

    setIsSending(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          turnstileToken,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send your message.");
      }

      // TRACK SUCCESSFUL CONTACT FORM SUBMISSION
      window.gtag?.("event", "generate_lead", {
        currency: "USD",
        value: 1,
        form_name: "homepage_contact_form",
        interest: formData.interest,
      });

      setSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

      // GET A FRESH TOKEN AFTER A FAILED SUBMISSION
      resetTurnstile();
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F3F3F8] px-6 py-28 text-brand-navy lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:gap-24">

        {/* LEFT SIDE */}
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-brand-pink">
            Let's connect
          </p>

          <h2 className="max-w-xl font-heading text-4xl font-semibold leading-tight md:text-6xl">
            Let's build
            <span className="block text-brand-pink">connections.</span>
          </h2>

          <p className="mt-7 max-w-md text-base leading-8 text-brand-navy/60">
            Whether you're an operator, wholesale partner or business, we'd love
            to explore how we can work together.
          </p>

          <div className="mt-12 space-y-7">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink">
                <Mail size={21} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-brand-navy/40">
                  Email
                </p>
                <p className="mt-1 font-medium">Get in touch with our team</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-pink/10 text-brand-pink">
                <MapPin size={21} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-brand-navy/40">
                  Our offices
                </p>
                <p className="mt-1 font-medium">London · Beirut</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <div className="rounded-3xl border border-brand-navy/10 bg-white p-7 shadow-[0_20px_70px_rgba(0,4,50,0.08)] md:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold text-brand-pink">
              Start a conversation
            </p>
            <h3 className="mt-2 font-heading text-2xl font-semibold">
              Tell us about your needs.
            </h3>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-brand-pink/5 p-8 text-center">
              <h4 className="font-heading text-xl font-semibold">
                Thank you!
              </h4>

              <p className="mt-2 text-sm text-brand-navy/60">
                Your form has been submitted successfully.
              </p>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    company: "",
                    interest: "",
                    message: "",
                  });
                  setErrors({});
                  setSubmitError("");
                  resetTurnstile();
                }}
                className="mt-5 text-sm font-semibold text-brand-pink hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-5">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Full name
                  </label>

                  <input
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(event) =>
                      handleFieldChange("name", event.target.value)
                    }
                    className="w-full rounded-xl border border-brand-navy/10 bg-brand-light px-4 py-3 text-sm outline-none transition focus:border-brand-pink"
                  />

                  {errors.name && (
                    <p className="mt-2 text-xs font-medium text-brand-pink">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Business email
                  </label>

                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(event) =>
                      handleFieldChange("email", event.target.value)
                    }
                    className="w-full rounded-xl border border-brand-navy/10 bg-brand-light px-4 py-3 text-sm outline-none transition focus:border-brand-pink"
                  />

                  {errors.email && (
                    <p className="mt-2 text-xs font-medium text-brand-pink">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Company
                </label>

                <input
                  type="text"
                  placeholder="Company name"
                  value={formData.company}
                  onChange={(event) =>
                    handleFieldChange("company", event.target.value)
                  }
                  className="w-full rounded-xl border border-brand-navy/10 bg-brand-light px-4 py-3 text-sm outline-none transition focus:border-brand-pink"
                />

                {errors.company && (
                  <p className="mt-2 text-xs font-medium text-brand-pink">
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  I am interested in
                </label>

                <select
                  value={formData.interest}
                  onChange={(event) =>
                    handleFieldChange("interest", event.target.value)
                  }
                  className="w-full rounded-xl border border-brand-navy/10 bg-brand-light px-4 py-3 text-sm text-brand-navy/70 outline-none transition focus:border-brand-pink"
                >
                  <option value="">Select your audience</option>
                  <option value="operator">Mobile operator</option>
                  <option value="wholesale">Wholesale partner</option>
                  <option value="business">Business</option>
                  <option value="other">Other</option>
                </select>

                {errors.interest && (
                  <p className="mt-2 text-xs font-medium text-brand-pink">
                    {errors.interest}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Message
                </label>

                <textarea
                  rows={4}
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={(event) =>
                    handleFieldChange("message", event.target.value)
                  }
                  className="w-full resize-none rounded-xl border border-brand-navy/10 bg-brand-light px-4 py-3 text-sm outline-none transition focus:border-brand-pink"
                />

                {errors.message && (
                  <p className="mt-2 text-xs font-medium text-brand-pink">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* CLOUDFLARE TURNSTILE */}
              <div className="flex justify-center">
                {TURNSTILE_SITE_KEY ? (
                  <Turnstile
                    key={widgetKey}
                    siteKey={TURNSTILE_SITE_KEY}
                    onSuccess={(token) => {
                      setTurnstileToken(token);
                      setSubmitError("");
                    }}
                    onExpire={() => {
                      setTurnstileToken("");
                    }}
                    onError={() => {
                      setTurnstileToken("");
                      setSubmitError(
                        "Security verification failed. Please try again."
                      );
                    }}
                  />
                ) : (
                  <p className="text-sm text-brand-pink">
                    Security verification is not configured.
                  </p>
                )}
              </div>

              {submitError && (
                <p className="text-center text-sm font-medium text-brand-pink">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSending || !turnstileToken || !TURNSTILE_SITE_KEY}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-brand-pink px-6 py-4 text-sm font-semibold text-white transition hover:bg-brand-plum disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? "Sending..." : "Send message"}

                {!isSending && (
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                )}
              </button>

              <p className="text-center text-xs text-brand-navy/40">
                We'll use your details to respond to your inquiry.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
