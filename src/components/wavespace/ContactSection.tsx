"use client";

import { useState } from "react";
import { ArrowRight, Mail, Phone, CheckCircle2 } from "lucide-react";

export function ContactSection() {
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
    <section id="contactSec" className="py-20 sm:py-32 bg-[#090909] text-white relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ebfe5b] mb-3">
                <span>/ Get In Touch</span>
              </div>
              <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Design &amp; development in one team.{" "}
                <span className="text-[#3f2fee]">Let&apos;s talk!</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed">
                Schedule a free strategy call to see how BitDiff01 can help turn your digital product
                into an unstoppable growth engine.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <a
                href="mailto:hello@bitdiff01.com"
                className="flex items-center gap-3 text-base text-gray-300 hover:text-white transition"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#3f2fee]">
                  <Mail className="w-5 h-5" />
                </div>
                <span>hello@bitdiff01.com</span>
              </a>

              <a
                href="https://wa.me/+16282657462"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-base text-gray-300 hover:text-white transition"
              >
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#25D366]">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+1 628-265-7462 (WhatsApp)</span>
              </a>
            </div>

            {/* Testimonial Quote Pill */}
            <div className="p-6 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
              <p className="text-sm text-gray-300 italic">
                &ldquo;What stands out most is BitDiff01’s ability to blend deep product thinking with
                exceptional visual design.&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <img
                  src="https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67877f9495e27059b10a641d_founder%20img.webp"
                  alt="Ishraq Khan"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-white">Ishraq Khan</div>
                  <div className="text-[11px] text-gray-400">CEO, Kodezi ($1.8M Raised)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-[#141414] border border-white/10 rounded-3xl p-8 sm:p-12">
            {isSubmitted ? (
              <div className="py-16 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-[#ebfe5b] mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white">Inquiry Received!</h3>
                <p className="text-gray-400 max-w-md mx-auto text-sm">
                  Thank you! Our founding design director will review your project requirements and
                  reply within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 text-sm font-semibold transition"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Cooper"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#3f2fee] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-2">
                      Enter Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#3f2fee] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2.5">
                    Where did you find us? <span className="text-gray-500">(Optional)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {sources.map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setFormData({ ...formData, source: s })}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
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
                  <label className="block text-xs font-semibold text-gray-300 mb-2">
                    Brief Project Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Tell us about your product, challenges, and timeline..."
                    className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#3f2fee] transition resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2.5">
                    Budget <span className="text-gray-500">(Optional)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setFormData({ ...formData, budget: b })}
                        className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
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
                    className="w-full py-4 px-8 rounded-full bg-[#3f2fee] hover:bg-[#3424d1] text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition duration-200 shadow-xl shadow-[#3f2fee]/25 disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[12px] text-gray-500 text-center">
                  By submitting, you agree to be contacted regarding your project inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

