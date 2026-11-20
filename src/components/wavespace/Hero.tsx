"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenContact: () => void;
}

export function Hero({ onOpenContact }: HeroProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Background Subtle Gradient & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3f2fee]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/[0.04] border border-black/10 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-[#1b1b1b] tracking-wide">
              Available for new projects
            </span>
          </motion.div>

          {/* Main H1 Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-['Guminert_New',Arial,sans-serif] text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#1b1b1b]"
          >
            A global UX design agency for products that{" "}
            <span className="text-[#3f2fee]">ship, convert,</span> and{" "}
            <span className="relative inline-block">
              scale
              <svg
                className="absolute left-0 -bottom-2 w-full h-3 text-[#ebfe5b] -z-10"
                viewBox="0 0 100 20"
                preserveAspectRatio="none"
                fill="currentColor"
              >
                <path d="M0,15 Q50,0 100,15 L100,20 L0,20 Z" />
              </svg>
            </span>
            .
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl lg:text-2xl text-gray-600 font-normal leading-relaxed max-w-2xl mx-auto"
          >
            Build your brand with design and development under one team. We design websites and apps
            with Webflow & Framer for startups and enterprises.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <button
              onClick={onOpenContact}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#3f2fee] hover:bg-[#3424d1] text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-[#3f2fee]/25 hover:shadow-xl hover:scale-105 flex items-center justify-center gap-3"
            >
              <span>Schedule a call</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#work"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1b1b1b] font-semibold text-base border border-black/10 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>See our work</span>
            </a>
          </motion.div>

          {/* Proof Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="pt-8 sm:pt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-gray-500 border-t border-black/5 mt-10"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <img
                  src="https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67877f9495e27059b10a641d_founder%20img.webp"
                  alt="Founder"
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
                <div className="w-8 h-8 rounded-full bg-[#1b1b1b] text-white text-[10px] font-bold flex items-center justify-center border-2 border-white">
                  550+
                </div>
              </div>
              <span className="font-medium text-[#1b1b1b]">
                Trusted by YC, a16z, Sequoia & Techstars
              </span>
            </div>

            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-300" />

            <div className="flex items-center gap-1.5 text-amber-500 font-semibold">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[#1b1b1b] font-bold ml-1">4.9 / 5</span>
              <span className="text-gray-400 font-normal">(250+ reviews on Clutch)</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

