"use client";

import { FormEvent, useState } from "react";

type ContactFormProps = {
  defaultProduct?: string;
};

export function ContactForm({ defaultProduct = "" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setStatus("error");
        setMessage(json.error || "Something went wrong.");
        return;
      }
      setStatus("ok");
      setMessage(json.message);
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Unable to submit right now. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h3 className="text-xl font-extrabold text-ink">Send an enquiry</h3>
      <p className="mt-1 text-sm text-muted">
        Our sales team will get back to you shortly.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-ink">Name *</span>
          <input
            name="name"
            required
            className="w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold text-ink">Phone *</span>
          <input
            name="phone"
            required
            className="w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-semibold text-ink">Email</span>
          <input
            name="email"
            type="email"
            className="w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-semibold text-ink">
            Product interest
          </span>
          <input
            name="product"
            defaultValue={defaultProduct}
            placeholder="e.g. Pantocrease DSR"
            className="w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1.5 block font-semibold text-ink">Message *</span>
          <textarea
            name="message"
            required
            rows={4}
            className="w-full rounded-xl border border-border bg-background px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 w-full rounded-full bg-brand py-3 text-sm font-bold text-white transition hover:bg-brand-hover disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {status === "loading" ? "Sending…" : "Submit Enquiry"}
      </button>

      {message && (
        <p
          className={`mt-3 text-sm ${
            status === "ok" ? "text-brand-deep" : "text-[#d64545]"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
