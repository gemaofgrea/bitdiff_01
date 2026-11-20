"use client";

export function ClientLogos() {
  const logosRow1 = [
    { name: "Sequoia", label: "SEQUOIA" },
    { name: "Y Combinator", label: "Y COMBINATOR" },
    { name: "Techstars", label: "TECHSTARS" },
    { name: "Delve", label: "DELVE" },
    { name: "Kodezi", label: "KODEZI" },
    { name: "HeyGen", label: "HEYGEN" },
    { name: "ZeroEssay", label: "ZERO ESSAY" },
    { name: "Cerebra", label: "CEREBRA" },
  ];

  const logosRow2 = [
    { name: "RecreateAI", label: "RECREATE AI" },
    { name: "Voicelab.AI", label: "VOICELAB" },
    { name: "Recruitly", label: "RECRUITLY" },
    { name: "PivotQ", label: "PIVOTQ" },
    { name: "a16z", label: "ANDREESSEN HOROWITZ" },
    { name: "K50", label: "K50 VENTURES" },
    { name: "Antler", label: "ANTLER" },
    { name: "NextView", label: "NEXTVIEW" },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-black/5 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 mb-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
          <span className="text-[#3f2fee]">/</span>
          <span>Trusted by 550+ companies from Seed to Series B</span>
        </div>
      </div>

      {/* Row 1 Marquee */}
      <div className="relative w-full overflow-hidden flex gap-8 select-none">
        <div className="flex shrink-0 items-center gap-12 sm:gap-16 animate-[marqueeLeft_35s_linear_infinite] hover:[animation-play-state:paused]">
          {[...logosRow1, ...logosRow1].map((logo, index) => (
            <div
              key={`row1-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-black/5 hover:border-black/20 hover:bg-gray-100 transition-all cursor-pointer group"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#3f2fee] opacity-40 group-hover:opacity-100 transition" />
              <span className="text-sm font-bold tracking-wider text-gray-500 group-hover:text-black transition">
                {logo.label}
              </span>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-12 sm:gap-16 animate-[marqueeLeft_35s_linear_infinite] hover:[animation-play-state:paused]" aria-hidden="true">
          {[...logosRow1, ...logosRow1].map((logo, index) => (
            <div
              key={`row1-clone-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-black/5 hover:border-black/20 hover:bg-gray-100 transition-all cursor-pointer group"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#3f2fee] opacity-40 group-hover:opacity-100 transition" />
              <span className="text-sm font-bold tracking-wider text-gray-500 group-hover:text-black transition">
                {logo.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 Marquee Reverse */}
      <div className="relative w-full overflow-hidden flex gap-8 select-none mt-4">
        <div className="flex shrink-0 items-center gap-12 sm:gap-16 animate-[marqueeLeft_40s_linear_infinite_reverse] hover:[animation-play-state:paused]">
          {[...logosRow2, ...logosRow2].map((logo, index) => (
            <div
              key={`row2-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-black/5 hover:border-black/20 hover:bg-gray-100 transition-all cursor-pointer group"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#ebfe5b] opacity-70 group-hover:opacity-100 transition" />
              <span className="text-sm font-bold tracking-wider text-gray-500 group-hover:text-black transition">
                {logo.label}
              </span>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-12 sm:gap-16 animate-[marqueeLeft_40s_linear_infinite_reverse] hover:[animation-play-state:paused]" aria-hidden="true">
          {[...logosRow2, ...logosRow2].map((logo, index) => (
            <div
              key={`row2-clone-${index}`}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-50 border border-black/5 hover:border-black/20 hover:bg-gray-100 transition-all cursor-pointer group"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#ebfe5b] opacity-70 group-hover:opacity-100 transition" />
              <span className="text-sm font-bold tracking-wider text-gray-500 group-hover:text-black transition">
                {logo.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

