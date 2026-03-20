"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
    setEmail("");
  };

  return (
    <div>
      <h3 className="font-display text-lg font-semibold text-cream mb-4">
        Stay Sweet
      </h3>
      <p className="font-body text-caption text-cream/60 mb-4">
        New flavors, locations & events in your inbox.
      </p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
              setSubmitted(false);
            }}
            placeholder="your@email.com"
            className="w-full px-4 py-3 rounded-[var(--glass-radius-sm)] bg-white/10 border border-white/15 text-cream font-body text-sm placeholder:text-cream/30 focus:outline-none focus:ring-2 focus:ring-purple/40 transition-all duration-300"
          />
        </div>
        <button
          type="submit"
          className={`px-5 py-3 rounded-[var(--glass-radius-sm)] text-sm font-medium transition-all duration-300 cursor-pointer ${
            submitted
              ? "bg-green-500 text-white"
              : "bg-gold text-charcoal hover:bg-champagne"
          }`}
        >
          {submitted ? "✓" : "Subscribe"}
        </button>
      </form>
      {error && (
        <p className="mt-2 text-sm text-pink-soft" role="alert" aria-live="polite">
          {error}
        </p>
      )}
      {submitted && (
        <p className="mt-2 text-sm text-green-400" aria-live="polite">
          You&apos;re in! Welcome to the Nobibi fam.
        </p>
      )}
    </div>
  );
}
