"use client";

import { motion } from "framer-motion";

export function Metrics() {
  const stats = [
    {
      value: "92%",
      label: "Client satisfaction",
      description: "Consistent 5-star ratings across post-project reviews on Clutch, Upwork, and G2.",
      accent: "#3f2fee",
    },
    {
      value: "$10B+",
      label: "Portfolio valuation",
      description: "Combined valuation of startups and enterprise products we've designed and scaled.",
      accent: "#ebfe5b",
    },
    {
      value: "100M+",
      label: "Global users reached",
      description: "Active daily users engaging with our web, mobile, SaaS, and AI interfaces worldwide.",
      accent: "#ff531a",
    },
    {
      value: "550+",
      label: "Companies shipped",
      description: "From YC & Techstars seed startups to Series B scaleups and Fortune 500 divisions.",
      accent: "#00d2ff",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#090909] text-white relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#3f2fee]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-[#ebfe5b]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
              <span className="text-[#3f2fee]">/</span>
              <span>Our Track Record</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-2xl leading-[1.15]">
              Bold UX design,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
                billion-dollar proof.
              </span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-base leading-relaxed">
            We measure impact, not just ship pixels. Every wireframe, interaction, and line of code is
            calibrated to accelerate activation and revenue.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8 rounded-2xl sm:rounded-3xl bg-[#141414] border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ backgroundColor: stat.accent }}
              />
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 font-['Guminert_New',Arial,sans-serif]">
                {stat.value}
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">{stat.label}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

