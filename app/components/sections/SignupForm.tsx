"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, heroStagger } from "@/app/lib/animations";

export default function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      id="signup"
      className="relative py-24 md:py-32 bg-cream"
      aria-label="Newsletter sign-up"
    >
      <motion.div
        className="max-w-xl mx-auto px-6"
        variants={heroStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div variants={fadeUp} className="text-center mb-10">
          <span className="font-body text-caption uppercase tracking-[0.2em] text-purple/60 font-medium block mb-4">
            Join the Nobibi Fam
          </span>
          <h2 className="font-display text-section text-text-primary mb-4">
            Get Your 15% Off
          </h2>
          <p className="font-body text-body text-text-muted">
            Enter your info below and we&apos;ll send you a code instantly.
          </p>
        </motion.div>

        {!submitted ? (
          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="glass p-8 md:p-10 space-y-5"
          >
            <div>
              <label htmlFor="signup-name" className="block font-body text-sm font-medium text-text-primary mb-2">
                First Name
              </label>
              <input
                id="signup-name"
                type="text"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(""); }}
                placeholder="Your first name"
                className="w-full px-5 py-3.5 rounded-[var(--glass-radius-sm)] bg-white/80 border border-purple/10 text-text-primary font-body text-body placeholder:text-text-muted/40 focus:outline-none focus:ring-2 focus:ring-purple/30 transition-all duration-300"
                style={{ boxShadow: "var(--shadow-input)" }}
              />
            </div>

            <div>
              <label htmlFor="signup-email" className="block font-body text-sm font-medium text-text-primary mb-2">
                Email Address
              </label>
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder="you@email.com"
                className="w-full px-5 py-3.5 rounded-[var(--glass-radius-sm)] bg-white/80 border border-purple/10 text-text-primary font-body text-body placeholder:text-text-muted/40 focus:outline-none focus:ring-2 focus:ring-purple/30 transition-all duration-300"
                style={{ boxShadow: "var(--shadow-input)" }}
              />
            </div>

            {error && (
              <p className="text-sm text-red-500 font-medium" role="alert" aria-live="polite">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full px-8 py-4 rounded-[var(--glass-radius-sm)] bg-purple text-white font-display font-semibold text-lg hover:shadow-[var(--glass-shadow-hover)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              Send Me My 15% Off Code
            </button>

            <p className="text-center text-caption text-text-muted/60 leading-relaxed">
              We respect your inbox. No spam, just the sweet stuff.
              <br />
              Unsubscribe anytime.
            </p>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-10 md:p-14 text-center"
          >
            <span className="text-5xl block mb-4">🎉</span>
            <h3 className="font-display text-2xl font-bold text-text-primary mb-3">
              You&apos;re In!
            </h3>
            <p className="font-body text-body text-text-muted mb-2">
              Check your inbox for your exclusive 15% off code.
            </p>
            <p className="font-body text-caption text-purple font-medium">
              Welcome to the Nobibi fam, {name}! 💜
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
