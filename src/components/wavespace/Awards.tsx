"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Awards() {
  const awards = [
    {
      num: "01",
      title: "140+ International design awards",
      description: "Recognized by Awwwards, FWA, Red Dot, and CSSDA for interaction design excellence.",
    },
    {
      num: "02",
      title: "100M+ Global users reached",
      description: "Proven UX architecture scaling from early testing to millions of monthly active users.",
    },
    {
      num: "03",
      title: "300%+ Average conversion uplift",
      description: "Data-driven CRO audits and redesigned checkout and onboarding funnels that move the needle.",
    },
    {
      num: "04",
      title: "480+ dev hours saved per project",
      description: "Production-ready front-end and structured design tokens that accelerate release velocity.",
    },
  ];

  return (
    <section className="py-20 sm:py-32 bg-black text-white relative border-t border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ebfe5b] mb-3">
            <span>/ Recognition & Impact</span>
          </div>
          <h2 className="font-['Guminert_New',Arial,sans-serif] text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Our awards &amp; <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
              achievements
            </span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, i) => (
            <motion.div
              key={award.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl sm:rounded-3xl bg-[#111111] border border-white/10 hover:border-[#3f2fee]/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group min-h-[280px]"
            >
              <div className="flex items-center justify-between">
                <span className="font-['Guminert_New',Arial,sans-serif] text-2xl font-bold text-gray-500 group-hover:text-[#ebfe5b] transition-colors">
                  {award.num}
                </span>
                <div className="w-10 h-10 rounded-full bg-white/5 group-hover:bg-[#3f2fee] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <h3 className="font-['Guminert_New',Arial,sans-serif] text-xl sm:text-2xl font-bold text-white leading-snug">
                  {award.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {award.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

