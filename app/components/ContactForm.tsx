"use client";

import { useState, type FormEvent } from "react";

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

const INQUIRY_TYPES = [
  "PLC & HMI Engineering",
  "Control Panels & Wiring",
  "Machine Servicing & Retrofits",
  "Request Quote / General Inquiry",
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!ACCESS_KEY || ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus("error");
      setFeedback(
        "The contact form is not configured yet. Please email contact@htunengineering.sg directly."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const formData = new FormData(form);
    const inquiryType =
      String(formData.get("inquiry_type") || "").trim() || "General Inquiry";

    formData.append("access_key", ACCESS_KEY);
    formData.append("from_name", "HTUN Engineering Website");
    formData.append("subject", `HTUN Engineering Inquiry — ${inquiryType}`);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus("success");
        setFeedback(
          "Thank you! Your inquiry has been sent. We will get back to you shortly."
        );
        form.reset();
      } else {
        setStatus("error");
        setFeedback(
          data.message ||
            "Something went wrong while sending your inquiry. Please email contact@htunengineering.sg."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your inquiry. Please try again or email contact@htunengineering.sg."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
    >
      {/* Web3Forms honeypot spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div>
        <label
          htmlFor="contact-name"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Name / Company <span className="text-orange-600">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          required
          placeholder="Your name or company"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Email <span className="text-orange-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            required
            placeholder="name@company.com"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            placeholder="+65 xxxx xxxx"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-type"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Inquiry Type
        </label>
        <select
          id="contact-type"
          name="inquiry_type"
          defaultValue={INQUIRY_TYPES[0]}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
        >
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Inquiry Details <span className="text-orange-600">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Machine model, PLC/HMI, issue, or project scope..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0f2b66]"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm text-emerald-800"
        >
          {feedback}
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          {feedback}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-[#0f2b66] hover:bg-[#0b1f4d] disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg text-sm transition"
      >
        {status === "submitting" ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
