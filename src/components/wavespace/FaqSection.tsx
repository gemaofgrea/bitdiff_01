"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What are your focus areas as a UI/UX design agency?",
      a: "Since 2019, BitDiff01 has focused on user-centered digital products, SaaS dashboards, mobile apps, MVPs, design systems, Webflow development, and complete brand identity design. We specialize in turning complex AI, Web3, and B2B workflows into clean, high-converting interfaces.",
    },
    {
      q: "Why is UI/UX design important for your business growth?",
      a: "Think of your website or app as the face of your business. If visitors find it frustrating or unclear, they bounce immediately. Superior UI/UX builds instant credibility, cuts customer acquisition cost, speeds up user onboarding, and compounds retention over the lifetime of your company.",
    },
    {
      q: "My website isn't generating enough leads. How can your design help?",
      a: "When a website fails to convert, the user journey is usually cluttered or misaligned with buyer intent. We perform a comprehensive UX audit to locate conversion leaks, redesign clear visual hierarchies, eliminate friction in signup funnels, and optimize micro-copy to boost lead volume.",
    },
    {
      q: "What separates BitDiff01 from other top UI/UX design agencies?",
      a: "Senior talent from day one. You work directly with the senior designers and developers who actually build your product—not junior account managers. We design code-ready components and write clean production front-ends so nothing gets lost between Figma and deployment.",
    },
    {
      q: "How could you help us redesign our app, website, or enterprise/B2B software?",
      a: "We start by auditing your existing telemetry and user pain points. We then map optimized user journeys, build an updated Figma design system with atomic components, prototype interactive user flows, and implement the build in modern Webflow, Framer, or React front-ends.",
    },
    {
      q: "Do you work with startups or only with B2B/enterprise companies?",
      a: "Both! We frequently partner with seed-stage startups to help them launch rapid MVPs and raise funding, while also serving enterprise and Series B+ clients requiring sophisticated design systems and scalable B2B web applications.",
    },
    {
      q: "What digital design tools and technologies do you use for UI UX design?",
      a: "We work primarily in Figma for UI/UX systems and design tokens, ProtoPie for high-fidelity interactive physics prototyping, Webflow & Framer for production marketing websites, and Next.js / TypeScript for full-stack custom applications.",
    },
    {
      q: "How long does the entire design process take?",
      a: "A typical high-impact design sprint runs between 3 to 8 weeks depending on scope. Fast-track landing page redesigns or MVP UI sprints can be delivered in as little as 2 to 3 weeks.",
    },
    {
      q: "How much do you charge for design services?",
      a: "We work on transparent fixed-scope deliverables so you never encounter surprise billing. Brand starter packs begin at $2,200, growth packs start at $4,400, and full custom MVP or enterprise design sprints are custom-scoped based on milestone requirements.",
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-32 bg-white text-[#1b1b1b] relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3f2fee]">
              <span>/ Common Questions</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1b1b1b]">
              Frequently asked questions
            </h2>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-black/10 bg-[#fbfbfb] overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-[#1b1b1b] hover:text-[#3f2fee] transition"
                  >
                    <span>{faq.q}</span>
                    <div
                      className={`w-8 h-8 rounded-full bg-black/5 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-[#3f2fee] text-white" : "text-[#1b1b1b]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="px-6 pb-6 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-black/5 pt-4"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

