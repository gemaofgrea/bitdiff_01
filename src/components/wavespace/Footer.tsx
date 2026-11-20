"use client";

import Link from "next/link";
import { Mail, Phone, ExternalLink, ArrowUpRight } from "lucide-react";

export function Footer() {
  const locations = [
    {
      country: "United States",
      address: "513 Mission St, San Francisco, CA 94105",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75293e2a45944a647a974_flag.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e0cda7487087044d6557_Sa%20bg%20image.avif",
    },
    {
      country: "Dubai",
      address: "3 91st St - Al Bada' - Dubai, UAE",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e39f21b64fd77f8d1821_Dubai%20Map.png",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e3ef3a09a609c87a1b88_Dubai%20Bg%20Image.avif",
    },
    {
      country: "Malaysia",
      address: "5, Jalan Walter Grenier, Bukit Bintang, 55100 KL",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75c78593e114b47155a1e_Malaysia.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75c926a27450e9080b1a2_Malaysia-bg.avif",
    },
    {
      country: "Indonesia",
      address: "Podomoro Park, Padmagriya 15/6 Bandung",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75ce14a3a838e5372b7e6_Indonesia.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75cefe3387eda7c384de8_Indonesia-bg.avif",
    },
    {
      country: "Bangladesh",
      address: "Oriental Gofur Tower, Mohammadpur, Dhaka",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75d1359bbfa2493b296af_Bangladesh.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75d49174468e25f1c12d8_Bangladesh-bg.avif",
    },
    {
      country: "Australia",
      address: "Ste 1106, Level 11/109 Pitt St, Sydney NSW 2000",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a8a722bc7bedab2e3c483c4_Aus%20Map.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a8a722be2aa7f9669e36c0d_Australia.avif",
    },
    {
      country: "Germany",
      address: "Herzogstraße 26A, 80803 München",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e39f3cc1fc9e4ccd8666_Germany%20Flag.png",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e3ef13a86d34f7b847c8_Germany%20Bg%20Image.avif",
    },
    {
      country: "Saudi Arabia",
      address: "Al Hejrah St - Al Hajlah, Makkah 24231",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c759edc7707e997bb7d8d3_Group%202147258225.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/69c75a7aa103010bf57082bf_Award%20card-arabiya.avif",
    },
    {
      country: "Canada",
      address: "505 Ed Mirvish Way, Toronto, ON M5V 1J2",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e39f21b64fd77f8d1824_Canada%20Map.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e3ee2bdbfa2617dce744_Canada%20Bg%20Image.avif",
    },
    {
      country: "Philippines",
      address: "3270 Moonwalk Access Rd, Pasay City, Metro Manila",
      flag: "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e39f3cc1fc9e4ccd8663_Philippines%20Flag.avif",
      bgImage:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a86e3efe99196a14ee19e1b_Philippines%20Bg%20Image.avif",
    },
  ];

  const teamMembers = [
    {
      name: "Shahid Miah",
      role: "CEO & Founder",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a454eaabee4e34393f1190_shahid%20vaia.webp",
      linkedin: "https://www.linkedin.com/in/shahidux/",
    },
    {
      name: "Noor Mohammad",
      role: "Head of Design",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a45b6e422992fd34f40749_minhaj%20vaia.webp",
      linkedin: "https://www.linkedin.com/in/noormminhaj/",
    },
    {
      name: "Barakatullah",
      role: "Senior Product Designer",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a45b6eee183e5c4bc87284_barakatullah%20vaia.webp",
    },
    {
      name: "Rabbi Mia",
      role: "UX Designer",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a45b6ed84a41d117552ddf_rabbi%20vaia.webp",
    },
    {
      name: "Saeid Ahmad",
      role: "SaaS Designer",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a454eae44e274ff2b2d2cf_saied%20vaia.webp",
    },
    {
      name: "Zahid Hasan",
      role: "Motion Designer",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a454ec25cccfee93219780_jahid%20vaia.webp",
    },
  ];

  return (
    <footer className="bg-[#090909] text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Top Brand Statement */}
        <div className="pb-16 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center">
              <span className="font-['Guminert_New',Arial,sans-serif] text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                BitDiff01
              </span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              BitDiff01 is a global UI/UX design and custom development agency that empowers startups
              and enterprises with scalable web, mobile, B2B and SaaS products built for maximum impact.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="mailto:hello@bitdiff01.com"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm flex items-center gap-2 transition"
            >
              <Mail className="w-4 h-4 text-[#3f2fee]" />
              hello@bitdiff01.com
            </a>
            <a
              href="https://wa.me/+16282657462"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-medium text-xs sm:text-sm flex items-center gap-2 transition"
            >
              <Phone className="w-4 h-4" />
              WhatsApp Direct
            </a>
          </div>
        </div>

        {/* Global Locations Grid */}
        <div className="py-16 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00d2ff] mb-8">
            <span>/ Global Presence (10 Locations)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {locations.map((loc) => (
              <div
                key={loc.country}
                className="relative rounded-2xl bg-[#141414] border border-white/10 p-5 overflow-hidden group hover:border-[#3f2fee] transition-all duration-300 min-h-[160px] flex flex-col justify-between"
              >
                {/* Silhouette Background */}
                <div
                  className="absolute inset-0 bg-cover bg-bottom opacity-10 group-hover:opacity-30 group-hover:scale-105 transition-all duration-500 pointer-events-none"
                  style={{ backgroundImage: `url(${loc.bgImage})` }}
                />

                <div className="relative z-10 flex items-center gap-2.5">
                  <img
                    src={loc.flag}
                    alt={loc.country}
                    className="w-5 h-5 rounded-full object-cover shrink-0"
                  />
                  <h4 className="font-bold text-white text-sm">{loc.country}</h4>
                </div>

                <p className="relative z-10 text-xs text-gray-400 leading-snug">
                  {loc.address}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Links Directory Columns */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 border-b border-white/10 text-sm">
          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4">
              Design Services
            </div>
            <ul className="space-y-2.5 text-gray-300">
              <li><a href="#services" className="hover:text-[#3f2fee] transition">UI UX Design</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Web Design</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Mobile App Design</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">SaaS Design</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Landing Page Design</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Brand Identity</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4">
              Strategy &amp; Research
            </div>
            <ul className="space-y-2.5 text-gray-300">
              <li><a href="#services" className="hover:text-[#3f2fee] transition">UX Research</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">UX Audit</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">UX Consultancy</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Usability Testing</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">CRO Service</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4">
              Development
            </div>
            <ul className="space-y-2.5 text-gray-300">
              <li><a href="#services" className="hover:text-[#3f2fee] transition">MVP Development</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Webflow Development</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">AI MVP Development</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">SaaS MVP</a></li>
              <li><a href="#services" className="hover:text-[#3f2fee] transition">Full Stack Dev</a></li>
            </ul>
          </div>

          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4">
              Agency
            </div>
            <ul className="space-y-2.5 text-gray-300">
              <li><a href="#work" className="hover:text-[#3f2fee] transition">Selected Work</a></li>
              <li><a href="#testimonials" className="hover:text-[#3f2fee] transition">Client Reviews</a></li>
              <li><a href="#team" className="hover:text-[#3f2fee] transition">Meet The Team</a></li>
              <li><a href="#tradeoff" className="hover:text-[#3f2fee] transition">Why BitDiff01</a></li>
              <li><a href="#faq" className="hover:text-[#3f2fee] transition">FAQs</a></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-4">
              Connect
            </div>
            <ul className="space-y-2.5 text-gray-300">
              <li><a href="https://clutch.co/profile/bitdiff01" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition">Clutch (4.9★) <ArrowUpRight className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://dribbble.com/bitdiff01agency" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition">Dribbble <ArrowUpRight className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://behance.net/bitdiff01agency" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition">Behance <ArrowUpRight className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://awwwards.com/bitdiff01" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white transition">Awwwards <ArrowUpRight className="w-3.5 h-3.5" /></a></li>
            </ul>
          </div>
        </div>

        {/* Team Badges Strip */}
        <div className="py-12 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Design &amp; Leadership Squad
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-xs font-semibold text-white">{member.name}</span>
                <span className="text-[10px] text-gray-400 font-normal">({member.role})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Massive Watermark Logo */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            BitDiff01 Digital Agency LLC &copy; 2026. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Security</a>
          </div>
        </div>

        {/* Huge Watermark Graphic */}
        <div className="mt-16 select-none opacity-10 pointer-events-none text-center">
          <span className="font-['Guminert_New',Arial,sans-serif] text-[18vw] font-black leading-none tracking-tighter text-white block">
            BITDIFF01
          </span>
        </div>
      </div>
    </footer>
  );
}
