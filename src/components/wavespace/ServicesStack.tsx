"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

interface ServicesStackProps {
  onOpenContact: () => void;
}

export function ServicesStack({ onOpenContact }: ServicesStackProps) {
  const services = [
    {
      title: "Brand Identity",
      description:
        "Create a trusted, global brand with our expert designs and strategies. We help improve your brand's visibility, credibility, and connection with customers both online and offline.",
      tags: [
        "Brand identity design",
        "Corporate identity design",
        "Brand strategy",
        "Motion graphics design",
        "Graphic design",
        "Startup branding",
      ],
      buttonText: "Build brand identity",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69565fbb22ded68b7a39e1ff_branding-identity-service-of-wavespace.avif",
      bgClass: "bg-[#3f2fee] text-white",
      btnClass: "bg-white text-[#1b1b1b] hover:bg-gray-100",
      tagClass: "bg-white/10 text-white border-white/20",
    },
    {
      title: "UI UX Design",
      description:
        "Turn your ideas into designs that help business growth. Our UI UX services create easy-to-use, eye-catching digital experiences that keep users engaged, improve satisfaction.",
      tags: [
        "UI UX Consulting",
        "UX Research",
        "Usability Testing",
        "UX Audit",
        "UI UX Design",
        "Design System Audit",
      ],
      buttonText: "Improve product UX",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69565fef09c6195a8eebdfd8_b2b-ui-ux-design.avif",
      bgClass: "bg-[#ffffff] text-[#1b1b1b] border border-black/10 shadow-lg",
      btnClass: "bg-[#1b1b1b] text-white hover:bg-black",
      tagClass: "bg-black/5 text-[#1b1b1b] border-black/10",
    },
    {
      title: "Web Design",
      description:
        "Get a website that looks great and drives real results. With responsive, user-friendly design, your site will engage visitors, boost conversions, and enhance your brand's online presence.",
      tags: [
        "Website Strategy",
        "UX Planning",
        "Custom UX/UI Design",
        "Responsive Design",
        "Landing Page Design",
        "Custom Web Development",
      ],
      buttonText: "Design website today",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/695660016e7fa600f1ded4cb_ai-web-ux-design.avif",
      bgClass: "bg-[#ebfe5b] text-[#1b1b1b]",
      btnClass: "bg-[#1b1b1b] text-white hover:bg-black",
      tagClass: "bg-black/10 text-[#1b1b1b] border-black/10 font-semibold",
    },
    {
      title: "Build Product (MVP)",
      description:
        "Turn your idea into a real product with our MVP development services. We focus on essential features, test with real users, and help you launch fast and learn from feedback, saving you time and money.",
      tags: [
        "Discovery & MVP Strategy",
        "UX/UI Design for MVP",
        "Prototypes & Wireframes",
        "Front & Back Development",
        "Third-Party API & Integration",
        "Quality Assurance & Testing",
      ],
      buttonText: "Start MVP project",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6956600b5336d6c6c37b5d0d_mvp-product-design-by-wavespace.avif",
      bgClass: "bg-[#ff531a] text-white",
      btnClass: "bg-white text-[#1b1b1b] hover:bg-gray-100",
      tagClass: "bg-white/10 text-white border-white/20",
    },
    {
      title: "Full Stack Development",
      description:
        "BitDiff01 builds fast, secure web applications with Next.js, React, Node.js, TypeScript, and cloud-native serverless backends engineered to scale smoothly with your user base.",
      tags: [
        "Frontend Development",
        "Backend Architecture",
        "Database Design",
        "API Integrations",
        "Cloud Deployment",
        "DevOps & Security",
      ],
      buttonText: "Start your project",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6ace270c98ba9bda861592eb_Full%20Stack%20Development.avif",
      bgClass: "bg-[#00d2ff] text-[#090909]",
      btnClass: "bg-[#090909] text-white hover:bg-black",
      tagClass: "bg-black/10 text-[#090909] border-black/10 font-medium",
    },
    {
      title: "Webflow & Framer",
      description:
        "Build blazing-fast, interactive marketing websites with our Webflow and Framer engineering services. Seamless CMS architecture, custom animations, and client-editable modules.",
      tags: [
        "Figma to Webflow",
        "Custom Interactions",
        "CMS Architecture",
        "Framer Components",
        "Speed Optimization",
        "Enterprise Migration",
      ],
      buttonText: "Launch Webflow site",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69565f4322ded68b7a39c15d_webflow-development-service.avif",
      bgClass: "bg-[#090909] text-white border border-white/10",
      btnClass: "bg-white text-[#1b1b1b] hover:bg-gray-100",
      tagClass: "bg-white/10 text-white border-white/20",
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-32 bg-[#090909] text-white relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="mb-16 pb-10 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ebfe5b] mb-3">
            <span>/ What We Do</span>
          </div>
          <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] max-w-3xl">
            Design and development services{" "}
            <span className="text-gray-400">from one team</span>
          </h2>
        </div>

        {/* Stacked Cards */}
        <div className="space-y-8 sm:space-y-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className={`rounded-3xl p-8 sm:p-12 lg:p-14 overflow-hidden relative ${service.bgClass} transition-transform duration-300 hover:scale-[1.01]`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Content */}
                <div className="lg:col-span-6 space-y-6">
                  <h3 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-extrabold tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg leading-relaxed opacity-90 max-w-xl">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs sm:text-sm px-3.5 py-1.5 rounded-full border ${service.tagClass}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={onOpenContact}
                      className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm transition-all shadow-md hover:scale-105 ${service.btnClass}`}
                    >
                      <span>{service.buttonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Image */}
                <div className="lg:col-span-6 flex items-center justify-center">
                  <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-black/10">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-auto object-cover max-h-[460px] hover:scale-105 transition-transform duration-500"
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

