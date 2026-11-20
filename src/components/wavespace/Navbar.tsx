"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, ArrowUpRight, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const servicesColumns = [
    {
      number: "01",
      category: "ERP & ENTERPRISE",
      items: [
        { label: "Enterprise ERP Solutions", href: "#services" },
        { label: "Custom ERP Development", href: "#services" },
        { label: "Supply Chain & Logistics ERP", href: "#services" },
        { label: "Finance & Operations ERP", href: "#services" },
        { label: "ERP Modernization", href: "#services" },
      ],
    },
    {
      number: "02",
      category: "SAAS & CLOUD",
      items: [
        { label: "Multi-Tenant SaaS Platforms", href: "#services" },
        { label: "SaaS Product Architecture", href: "#services" },
        { label: "Cloud Scalability & Microservices", href: "#services" },
        { label: "SaaS Billing & Subscriptions", href: "#services" },
        { label: "Real-Time Data Pipelines", href: "#services" },
      ],
    },
    {
      number: "03",
      category: "MOBILE & WEB",
      items: [
        { label: "iOS & Android Mobile Apps", href: "#services" },
        { label: "React Native & Flutter", href: "#services" },
        { label: "Full-Stack Web Applications", href: "#services" },
        { label: "Progressive Web Apps (PWA)", href: "#services" },
        { label: "Enterprise APIs & Backends", href: "#services" },
      ],
    },
    {
      number: "04",
      category: "AI & SOFTWARE",
      items: [
        { label: "AI Automation & Workflows", href: "#services" },
        { label: "Software Integrated with AI", href: "#services" },
        { label: "Autonomous Business Agents", href: "#services" },
        { label: "Custom Enterprise Software", href: "#services" },
        { label: "Dedicated Engineering", href: "#pricing" },
      ],
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-black/5 shadow-sm py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <span className="font-['Guminert_New',Arial,sans-serif] font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1b1b1b]">
            BitDiff01
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#1b1b1b]">
          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="flex items-center gap-1.5 py-2 hover:text-[#3f2fee] transition-colors font-medium focus:outline-none"
            >
              Services
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  isServicesOpen ? "rotate-180 text-[#3f2fee]" : ""
                }`}
              />
            </button>

            {/* Mega Dropdown Menu */}
            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[920px] bg-white rounded-2xl shadow-2xl border border-black/10 overflow-hidden p-8 z-50"
                >
                  <div className="grid grid-cols-4 gap-8">
                    {servicesColumns.map((col) => (
                      <div key={col.category} className="space-y-4">
                        <div className="flex items-center gap-2 pb-2 border-b border-black/5">
                          <span className="text-xs font-bold text-[#3f2fee]">{col.number}</span>
                          <span className="text-xs font-bold tracking-wider text-gray-400">
                            {col.category}
                          </span>
                        </div>
                        <ul className="space-y-2.5">
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <a
                                href={item.href}
                                onClick={() => setIsServicesOpen(false)}
                                className="group flex items-center justify-between text-sm text-[#1b1b1b] hover:text-[#3f2fee] transition-colors"
                              >
                                <span>{item.label}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-[#3f2fee]" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Mega Menu Bottom Callout */}
                  <div className="mt-8 pt-6 border-t border-black/5 flex items-center justify-between bg-slate-50 -mx-8 -mb-8 px-8 py-5">
                    <div>
                      <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Still deciding?
                      </div>
                      <div className="text-sm font-medium text-[#1b1b1b]">
                        Every great product starts with a 30-minute call.
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsServicesOpen(false);
                        onOpenContact();
                      }}
                      className="px-5 py-2.5 rounded-full bg-[#3f2fee] text-white text-xs font-semibold hover:bg-[#3424d1] flex items-center gap-2 transition"
                    >
                      Book a call
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="#work" className="hover:text-[#3f2fee] transition-colors">
            Selected Work
          </a>
          <a href="#industries" className="hover:text-[#3f2fee] transition-colors">
            Industries
          </a>
          <a href="#tradeoff" className="hover:text-[#3f2fee] transition-colors">
            Why Us
          </a>
          <a href="#testimonials" className="hover:text-[#3f2fee] transition-colors">
            Reviews
          </a>
          <a href="#team" className="hover:text-[#3f2fee] transition-colors">
            Team
          </a>
          <a href="#faq" className="hover:text-[#3f2fee] transition-colors">
            FAQs
          </a>
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenContact}
            className="hidden sm:inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#3f2fee] hover:bg-[#3424d1] text-white font-medium text-sm transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02]"
          >
            <span>Book a call</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
            >
              <path
                d="M11.5 6.77417L6.72534 11.5488L5.81468 10.6382L9.03469 7.41817H0.5V6.13017H9.03469L5.81468 2.91017L6.72534 1.99951L11.5 6.77417Z"
                fill="currentColor"
              />
            </svg>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#1b1b1b] hover:bg-black/5"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-black/10 px-6 py-6 overflow-hidden"
          >
            <div className="space-y-4">
              <a
                href="#services"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-[#1b1b1b] py-1"
              >
                Services
              </a>
              <a
                href="#work"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-[#1b1b1b] py-1"
              >
                Selected Work
              </a>
              <a
                href="#industries"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-[#1b1b1b] py-1"
              >
                Industries
              </a>
              <a
                href="#tradeoff"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-[#1b1b1b] py-1"
              >
                Why BitDiff01
              </a>
              <a
                href="#testimonials"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-[#1b1b1b] py-1"
              >
                Reviews
              </a>
              <a
                href="#faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-lg font-semibold text-[#1b1b1b] py-1"
              >
                FAQs
              </a>

              <div className="pt-4 border-t border-black/10">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-3 rounded-full bg-[#3f2fee] text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <span>Book a call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

