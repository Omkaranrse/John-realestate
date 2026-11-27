"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

interface InquiryFormProps {
  mode?: "property" | "contact";
  subjectName?: string;
  submitLabel?: string;
}

export function InquiryForm({
  mode = "contact",
  subjectName,
  submitLabel,
}: InquiryFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    subjectName
      ? `I would like more information on ${subjectName} (pricing, availability, and site visit).`
      : ""
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (mode === "contact") {
      if (!firstName.trim()) nextErrors.firstName = "First name is required.";
      if (!lastName.trim()) nextErrors.lastName = "Last name is required.";
    } else {
      if (!fullName.trim()) nextErrors.fullName = "Your name is required.";
    }

    const cleanedPhone = phone.replace(/[\s\-+]/g, "");
    if (!cleanedPhone || cleanedPhone.length < 10) {
      nextErrors.phone = "Please enter a valid 10-digit phone number.";
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!message.trim()) {
      nextErrors.message = "Please include a brief note or requirement.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-stone border border-bronze/40 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-bronze shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-serif text-2xl font-medium text-charcoal">
              Demo Inquiry Preview Recorded
            </h4>
            <p className="text-sm leading-relaxed text-muted">
              Thank you{mode === "contact" ? `, ${firstName}` : `, ${fullName}`}.
              Because this is a standalone design demonstration for John Real
              Estate, no inquiry was transmitted to an external server.
            </p>
            <p className="text-sm leading-relaxed text-charcoal">
              To speak directly with an advisor today, please call{" "}
              <a
                href={siteConfig.phones[0].tel}
                className="font-semibold underline decoration-bronze underline-offset-4"
              >
                {siteConfig.phones[0].label}
              </a>{" "}
              or{" "}
              <a
                href={siteConfig.phones[1].tel}
                className="font-semibold underline decoration-bronze underline-offset-4"
              >
                {siteConfig.phones[1].label}
              </a>
              , or reach us on WhatsApp.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-charcoal text-ivory px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-bronze transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Advisory
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-hairline text-charcoal hover:border-charcoal transition-colors"
          >
            Reset Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {mode === "contact" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-first-name"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-1.5"
            >
              First Name *
            </label>
            <input
              id="contact-first-name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className="w-full bg-white border border-hairline px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze"
            />
            {errors.firstName && (
              <p className="mt-1 text-xs text-red-700">{errors.firstName}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="contact-last-name"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-1.5"
            >
              Last Name *
            </label>
            <input
              id="contact-last-name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className="w-full bg-white border border-hairline px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze"
            />
            {errors.lastName && (
              <p className="mt-1 text-xs text-red-700">{errors.lastName}</p>
            )}
          </div>
        </div>
      ) : (
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            Name *
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-white border border-hairline px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
          )}
        </div>
      )}

      <div className={mode === "contact" ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"}>
        <div>
          <label
            htmlFor={`${mode}-email`}
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            Email *
          </label>
          <input
            id={`${mode}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full bg-white border border-hairline px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-700">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${mode}-phone`}
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-1.5"
          >
            {mode === "contact" ? "Mobile Number *" : "Phone *"}
          </label>
          <input
            id={`${mode}-phone`}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full bg-white border border-hairline px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${mode}-message`}
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-charcoal mb-1.5"
        >
          Message *
        </label>
        <textarea
          id={`${mode}-message`}
          rows={mode === "contact" ? 4 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your property preferences, budget, or questions..."
          className="w-full bg-white border border-hairline px-4 py-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none focus:border-bronze resize-y"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-charcoal text-ivory py-3.5 px-6 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-bronze transition-colors"
      >
        {submitLabel ||
          (mode === "property"
            ? "Request Project Details"
            : "Schedule a Consultation")}
      </button>

      <div className="pt-1 flex items-center justify-between text-[11px] text-muted">
        <span>Demo preview form — direct advisory available 10 AM – 7 PM</span>
        <a
          href={siteConfig.phones[1].tel}
          className="inline-flex items-center gap-1 text-charcoal hover:text-bronze-dark font-medium"
        >
          <Phone className="h-3 w-3 text-bronze" />
          {siteConfig.phones[1].label}
        </a>
      </div>
    </form>
  );
}
