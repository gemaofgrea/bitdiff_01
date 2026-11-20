"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

interface CaseStudiesProps {
  onOpenContact: () => void;
}

export function CaseStudies({ onOpenContact }: CaseStudiesProps) {
  const projects = [
    {
      title: "Kodezi",
      category: "AI Codebase Platform",
      tag: "$1.8M Seed-Funded",
      description:
        "The AI code generator built for SaaS engineering teams to speed up debugging, refactor legacy code, and boost developer output by 3x.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1054/6a99412e4ba570adec0633a0_Kodezi.avif",
      accent: "#3f2fee",
      metrics: ["+310% Conversion Uplift", "500K+ Active Devs", "99.4% CSAT"],
    },
    {
      title: "Cerebra",
      category: "Enterprise Cybersecurity",
      tag: "Series A Scaleup",
      description:
        "Enterprise-grade threat intelligence and attack surface reduction suite designed with high-density data visualizations for mission-critical SecOps.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1054/6a99504eea279987566a7576_Cerebra.avif",
      accent: "#00d2ff",
      metrics: ["Enterprise WCAG 2.1 AA", "Sub-second Query UX", "Zero Churn"],
    },
    {
      title: "Connectome",
      category: "AI Workflow Engine",
      tag: "YC Backed",
      description:
        "Multi-agent generative workflow orchestrator with intuitive canvas-based node interfaces, real-time collaboration, and automated API publishing.",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1054/6a9949a796131f0a19c2ad21_Connectome.avif",
      accent: "#ff531a",
      metrics: ["24-Day MVP Launch", "$4.2M Follow-on", "Viral ProductHunt #1"],
    },
  ];

  return (
    <section id="work" className="py-20 sm:py-32 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-10 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3f2fee] mb-3">
              <span>/ Selected Work</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-[#1b1b1b] leading-[1.15]">
              Products we&apos;ve designed,{" "}
              <span className="text-gray-400">built, and shipped</span>
            </h2>
          </div>
          <button
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[#1b1b1b] font-semibold text-sm border border-black/10 transition"
          >
            <span>Start a project like this</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Project Cards */}
        <div className="space-y-12 sm:space-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="group rounded-3xl bg-[#f8f9fa] border border-black/5 hover:border-black/15 overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                {/* Left Description Column */}
                <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-black text-white">
                      {project.category}
                    </span>
                    <span className="px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide bg-[#3f2fee]/10 text-[#3f2fee]">
                      {project.tag}
                    </span>
                  </div>

                  <h3 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-4xl font-extrabold text-[#1b1b1b] tracking-tight group-hover:text-[#3f2fee] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-base leading-relaxed">{project.description}</p>

                  {/* Highlight Metrics */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.metrics.map((m) => (
                      <span
                        key={m}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-black/5 text-[#1b1b1b]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={onOpenContact}
                      className="inline-flex items-center gap-2 font-semibold text-sm text-[#1b1b1b] group-hover:text-[#3f2fee] transition"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Right Image Mockup Column */}
                <div className="lg:col-span-7 bg-gray-100 p-4 sm:p-8 lg:p-10 flex items-center justify-center overflow-hidden">
                  <div className="relative w-full rounded-2xl overflow-hidden shadow-lg group-hover:scale-[1.02] transition-transform duration-500">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-auto object-cover max-h-[480px]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

