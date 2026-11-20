"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface IndustriesProps {
  onOpenContact: () => void;
}

export function Industries({ onOpenContact }: IndustriesProps) {
  const industries = [
    {
      title: "Healthtech & Telemedicine",
      description:
        "Accessible, WCAG-compliant interfaces for patient-facing apps where clarity and trust aren't optional; we designed around the people using them.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a3914c5ce24c9008a033a1f_Healthtech%20%26%20telemedicine.avif",
      span: "lg:col-span-7",
    },
    {
      title: "AI Products & AI SaaS",
      description:
        "AI gives you the model. We design the product around it, from autonomous AI agents to collaborative GenAI co-pilots.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a3914c4ebeadc9ad659cd86_AI%20products%20%26%20AI%20SaaS.avif",
      span: "lg:col-span-5",
    },
    {
      title: "E-commerce & Retail",
      description:
        "From high-conversion D2C storefronts to global marketplaces, we optimize every micro-step from initial browse to checkout completion.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a3914c5f15210664e71de7f_E-commerce%20%26%20retail.avif",
      span: "lg:col-span-5",
    },
    {
      title: "Real Estate & PropTech",
      description:
        "Modern brokerage management tools, 3D listing platforms, and mortgage calculators that turn casual browsers into qualified leads.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a3914c50d723421767dec22_Real%20estate%20%26%20PropTech.avif",
      span: "lg:col-span-7",
    },
    {
      title: "Fintech & Blockchain",
      description:
        "We design financial dashboards, trading portals, and crypto custody interfaces that users trust with their balance and daily operations.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a3914c5f4de5440d086df81_Fintech%20%26%20blockchain.avif",
      span: "lg:col-span-6",
    },
    {
      title: "EdTech & Learning",
      description:
        "Interactive course delivery platforms and interactive learning suites where intuitive navigation keeps student drop-off to an absolute minimum.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a39187a324798d28fa1f581_EdTech%20%26%20learning.avif",
      span: "lg:col-span-6",
    },
  ];

  return (
    <section id="industries" className="py-20 sm:py-32 bg-[#000012] text-white relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00d2ff] mb-3">
              <span>/ Industries We Serve</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] max-w-2xl">
              Built for how each{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
                industry breaks
              </span>
            </h2>
          </div>
          <div className="space-y-4 max-w-md">
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Every industry has its own way to lose a customer. We research where conversion leaks
              occur, then design the fix.
            </p>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3f2fee] hover:bg-[#3424d1] text-white font-semibold text-xs transition"
            >
              <span>Discuss your industry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Dynamic Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`${ind.span} rounded-3xl bg-[#0c0c20] border border-white/10 overflow-hidden group hover:border-[#3f2fee]/50 transition-all duration-300 flex flex-col justify-between`}
            >
              <div className="p-8 sm:p-10 space-y-3">
                <h3 className="font-['Guminert_New',Arial,sans-serif] text-2xl sm:text-3xl font-bold text-white group-hover:text-[#00d2ff] transition-colors">
                  {ind.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {ind.description}
                </p>
              </div>

              <div className="px-8 pb-8 pt-2">
                <div className="rounded-2xl overflow-hidden shadow-2xl bg-black/40 border border-white/10 aspect-video sm:aspect-[16/9]">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

