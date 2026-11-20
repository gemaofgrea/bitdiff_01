"use client";

import { useState } from "react";
import { Play, Volume2, VolumeX, Quote } from "lucide-react";

export function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  const testimonials = [
    {
      name: "Cameron Knox",
      role: "CMO, RecreateAI",
      quote:
        "BitDiff01 completely revamped our product site from WordPress to Webflow. Incredibly responsive, detail-oriented, and they work tirelessly until it's perfect. Exceptional experience.",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67877f9495e27059b10a641d_founder%20img.webp",
      videoUrl:
        "https://d20nq15pdc4uu8.cloudfront.net/Wavespace+-+UI%3AUX+design+for+future+unicorns+.mp4",
      tag: "Conversion 3.4x",
    },
    {
      name: "Ishraq Khan",
      role: "CEO & Founder, Kodezi",
      quote:
        "What stands out most is BitDiff01’s ability to blend deep product thinking with exceptional visual design. They built our entire developer portal and helped us raise our $1.8M seed.",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a454eaabee4e34393f1190_shahid%20vaia.webp",
      videoUrl:
        "https://d20nq15pdc4uu8.cloudfront.net/Wavespace+-+UI%3AUX+design+for+future+unicorns+.mp4",
      tag: "Seed Round Ready",
    },
    {
      name: "Elena Rostova",
      role: "Head of Product, Cerebra AI",
      quote:
        "Senior designers from day one. Nothing was lost in translation from Figma into production code. Shipped in weeks what other agencies quoted for quarters.",
      avatar:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/67a454ec25cccfee93219780_jahid%20vaia.webp",
      videoUrl:
        "https://d20nq15pdc4uu8.cloudfront.net/Wavespace+-+UI%3AUX+design+for+future+unicorns+.mp4",
      tag: "Saved 480 Dev Hours",
    },
  ];

  return (
    <section className="py-20 sm:py-32 bg-[#090909] text-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ebfe5b] mb-3">
              <span>/ Client Testimonials</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15]">
              Hear what our clients say
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm sm:text-base">
            Real feedback from venture-backed founders and product leaders who scaled with BitDiff01.
          </p>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="relative rounded-2xl sm:rounded-3xl bg-[#141414] border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              {/* Media Preview Box */}
              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <video
                  src={t.videoUrl}
                  autoPlay
                  loop
                  muted={activeVideo !== idx}
                  playsInline
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/40" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-[#ebfe5b] border border-white/10">
                    {t.tag}
                  </span>
                </div>

                <button
                  onClick={() => setActiveVideo(activeVideo === idx ? null : idx)}
                  className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md text-white flex items-center justify-center transition-transform hover:scale-110"
                  aria-label={`Play testimonial from ${t.name}`}
                >
                  {activeVideo === idx ? (
                    <Volume2 className="w-5 h-5 text-white" />
                  ) : (
                    <Play className="w-5 h-5 fill-white ml-0.5 text-white" />
                  )}
                </button>
              </div>

              {/* Quote & Author Info */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <Quote className="w-6 h-6 text-[#3f2fee]" />
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/20"
                  />
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

