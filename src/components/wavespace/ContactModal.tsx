"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    source: "Google",
    description: "",
    budget: "$10K-$20K",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const sources = ["Google", "AI Search", "Referral", "Social Media", "Other"];
  const budgets = [
    "Not sure",
    "$2K-$5K",
    "$5K-$10K",
    "$10K-$20K",
    "$20K-$50K",
    "$50K-$100K",
    "$100K+",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-[#090909] border border-white/10 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden z-10 text-white my-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-200"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[85vh] overflow-y-auto">
              {/* Left Column: Context & Proof */}
              <div className="lg:col-span-5 bg-[#121212] p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
                <div>
                  <div className="inline-block px-3 py-1 rounded-full bg-[#3f2fee]/20 border border-[#3f2fee]/40 text-[#ebfe5b] text-xs font-semibold uppercase tracking-wider mb-4">
                    Book a Strategy Call
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                    Stop losing customers to bad UX
                  </h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6">
                    Your competitors are converting 3x more visitors. Not because they have a better
                    product, but because they have a better design.
                  </p>

                  <div className="pt-6 border-t border-white/10 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      Trusted by 550+ global founders
                    </div>
                    <div className="flex flex-wrap gap-3 items-center opacity-70">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-white/5 border border-white/10">
                        Y Combinator
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-white/5 border border-white/10">
                        a16z
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-white/5 border border-white/10">
                        Sequoia
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded bg-white/5 border border-white/10">
                        Kodezi
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 mt-8 space-y-3">
                  <a
                    href="mailto:hello@bitdiff01.com"
                    className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#3f2fee]" />
                    hello@bitdiff01.com
                  </a>
                  <a
                    href="https://wa.me/+16282657462"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#25D366]" />
                    +1 628-265-7462 (WhatsApp)
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Form */}
              <div className="lg:col-span-7 p-6 sm:p-8">
                {isSubmitted ? (
                  <div className="py-16 text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-[#ebfe5b] mx-auto animate-bounce" />
                    <h4 className="text-2xl font-bold text-white">Thank You!</h4>
                    <p className="text-gray-400 max-w-md mx-auto text-sm">
                      Your inquiry has been received. Our design director will reach out within 24
                      hours with a customized plan.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-4 px-6 py-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 text-sm font-semibold transition"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Jane Cooper"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#3f2fee] transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                          Work Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jane@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#3f2fee] transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-2">
                        Where did you find us?
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {sources.map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setFormData({ ...formData, source: s })}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                              formData.source === s
                                ? "bg-white text-black border-white"
                                : "bg-white/5 text-gray-400 border-white/10 hover:border-white/30"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Brief Project Description <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Tell us about your product, timeline, and goals..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#3f2fee] transition resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-2">
                        Estimated Budget
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {budgets.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setFormData({ ...formData, budget: b })}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                              formData.budget === b
                                ? "bg-[#3f2fee] text-white border-[#3f2fee]"
                                : "bg-white/5 text-gray-400 border-white/10 hover:border-white/30"
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-full bg-[#3f2fee] hover:bg-[#3424d1] text-white font-semibold text-sm flex items-center justify-center gap-2 transition duration-200 shadow-lg shadow-[#3f2fee]/30 disabled:opacity-50"
                      >
                        {isSubmitting ? "Sending..." : "Send project message"}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-gray-500 text-center">
                      By submitting, you agree to be contacted about your request. No spam, ever.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

