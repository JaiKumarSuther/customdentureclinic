"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site, locations } from "@/lib/data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [clinic, setClinic] = useState(locations[0].suburb);
  const [message, setMessage] = useState("");

  const mailto = () => {
    const subject = encodeURIComponent(
      `Website enquiry — ${clinic} clinic`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nPreferred clinic: ${clinic}\n\n${message}`,
    );
    return `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailto();
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" htmlFor="name" required>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Email" htmlFor="email" required>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          className={inputClass}
        />
      </Field>

      <Field label="Preferred clinic" htmlFor="clinic">
        <select
          id="clinic"
          name="clinic"
          value={clinic}
          onChange={(e) => setClinic(e.target.value)}
          className={inputClass}
        >
          {locations.map((l) => (
            <option key={l.slug} value={l.suburb}>
              {l.suburb}
            </option>
          ))}
        </select>
      </Field>

      <Field label="How can we help?" htmlFor="message" required>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      </Field>

      <button
        type="submit"
        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-coral-400 px-8 py-3.5 text-base font-medium text-teal-900 shadow-soft transition-all hover:bg-coral-500 hover:text-white hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden />
        Send enquiry
      </button>

      <p className="text-xs text-ink-600">
        This opens your email app addressed to {site.email}. Prefer to call?
        Buderim {locations[0].phone} · Caloundra {locations[1].phone}.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-teal-900/15 bg-sand-50 px-4 py-3 text-base text-ink-900 transition-colors placeholder:text-ink-500 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-teal-900"
      >
        {label}
        {required && <span className="text-coral-600"> *</span>}
      </label>
      {children}
    </div>
  );
}
