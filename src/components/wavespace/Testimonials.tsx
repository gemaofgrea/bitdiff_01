"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      company: "Kodezi",
      quote:
        "What stands out most is BitDiff01’s ability to blend deep product thinking with exceptional visual design. They transformed our developer dashboard and created an onboarding flow that doubled our daily activations.",
      author: "Ishraq Khan",
      role: "CEO & Founder, Kodezi",
      rating: 5,
      result: "+210% User Retention",
    },
    {
      company: "RecreateAI",
      quote:
        "The site has become our strongest conversion channel. Their attention to subtle micro-interactions and high-performance Webflow code gave us an unfair advantage against our legacy competitors.",
      author: "Cameron Knox",
      role: "Head of Growth, RecreateAI",
      rating: 5,
      result: "400% Lead Volume",
    },
    {
      company: "Delve Enterprise",
      quote:
        "They didn’t just give us Figma mockups; they gave us a live, high-converting product ready for our Series A pitch. Investors specifically commented on how polished our user journey was.",
      author: "Alex Morgan",
      role: "Co-Founder, Delve",
      rating: 5,
      result: "$3.5M Follow-On Round",
    },
    {
      company: "Voicelab.AI",
      quote:
        "Fast, communicative, and ridiculously skilled in Webflow, Framer, and custom motion graphics. BitDiff01 operates like an elite internal squad rather than an external vendor.",
      author: "Sarah Turner",
      role: "VP Design, Voicelab",
      rating: 5,
      result: "14-Day Delivery",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 sm:py-32 bg-white text-[#1b1b1b] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8 pb-10 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#3f2fee] mb-3">
              <span>/ Client Reviews</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-[#1b1b1b] leading-[1.15] max-w-2xl">
              What our clients said about{" "}
              <span className="text-gray-400">working with us</span>
            </h2>
          </div>

          {/* Clutch Rating Box */}
          <div className="flex items-center gap-4 bg-gray-50 border border-black/10 rounded-2xl p-4 sm:p-5">
            <div className="text-4xl font-extrabold text-[#1b1b1b] font-['Guminert_New',Arial,sans-serif]">
              4.9
            </div>
            <div>
              <div className="flex gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <div className="text-xs font-semibold text-gray-500 mt-1">
                250+ verified reviews on Clutch, Upwork &amp; G2
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Content */}
        <div className="relative rounded-3xl bg-[#f8f9fa] border border-black/10 p-8 sm:p-14 lg:p-16">
          <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-8">
              <span className="px-4 py-1.5 rounded-full bg-[#3f2fee]/10 text-[#3f2fee] text-xs font-bold tracking-wider uppercase">
                {reviews[currentIndex].company}
              </span>
              <span className="text-xs font-bold text-gray-500 bg-white px-3 py-1 rounded-full border border-black/5">
                {reviews[currentIndex].result}
              </span>
            </div>

            <Quote className="w-10 h-10 text-gray-300 mb-6" />

            <p className="font-['Guminert_New',Arial,sans-serif] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1b1b1b] leading-relaxed mb-10">
              &ldquo;{reviews[currentIndex].quote}&rdquo;
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-black/10">
              <div>
                <div className="font-bold text-lg text-[#1b1b1b]">
                  {reviews[currentIndex].author}
                </div>
                <div className="text-sm text-gray-500">{reviews[currentIndex].role}</div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="w-12 h-12 rounded-full border border-black/10 hover:border-black/30 hover:bg-white flex items-center justify-center transition"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5 text-[#1b1b1b]" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-12 h-12 rounded-full bg-[#1b1b1b] hover:bg-black text-white flex items-center justify-center transition"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

