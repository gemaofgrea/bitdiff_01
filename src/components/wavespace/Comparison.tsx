"use client";

import { Check, X } from "lucide-react";

export function Comparison() {
  const points = [
    {
      titleBitDiff01: "Senior from day one",
      descBitDiff01:
        "The people who pitch you are the people who build you. No junior swap after you sign.",
      titleTraditional: "Pitch team, then a handoff",
      descTraditional:
        "Senior partners win the deal, a junior team does the work. You get Figma files, a handoff doc, and goodbye.",
    },
    {
      titleBitDiff01: "We ship the build ourselves",
      descBitDiff01:
        "We design code-ready and write the front-end. Nothing dies between Figma and production.",
      titleTraditional: "Handoff, then hope",
      descTraditional:
        "A pixel-perfect Figma file your devs have to reverse-engineer, and half the polish quietly dies in the build.",
    },
    {
      titleBitDiff01: "We stay and optimize",
      descBitDiff01:
        "We design for activation and conversion, run CRO and A/B tests, and stay long after launch.",
      titleTraditional: "Invoice closes, team leaves",
      descTraditional:
        "The invoice clears, and the team moves on. Whether the funnel actually moves is your problem.",
    },
    {
      titleBitDiff01: "One fixed number",
      descBitDiff01:
        "Scoped up front before we start. No change orders, no surprise line items.",
      titleTraditional: "Low quote, then add-ons",
      descTraditional:
        "A low number wins the deal, then the extras land. The final invoice rarely matches the proposal.",
    },
    {
      titleBitDiff01: "A live product, in production",
      descBitDiff01:
        "You walk away with something real users can use, shipped, running, and converting. Not a folder to hand to someone else.",
      titleTraditional: "A folder of deliverables",
      descTraditional:
        "You walk away with Figma files, a deck, and a handoff doc. Turning any of it into a working product is on you.",
    },
  ];

  return (
    <section id="tradeoff" className="py-20 sm:py-32 bg-[#090909] text-white relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#ebfe5b] mb-3">
              <span>/ The Honest Trade-Off</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] max-w-2xl">
              In-house hire, freelancer, or{" "}
              <span className="text-[#3f2fee]">BitDiff01?</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
            Pick BitDiff01 if you want an embedded design and dev team that designs research-first and
            ships investor-ready live in days, not next quarter.
          </p>
        </div>

        {/* Comparison Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* BitDiff01 Column */}
          <div className="rounded-3xl bg-[#141414] border-2 border-[#3f2fee] p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 px-5 py-2 bg-[#3f2fee] text-white text-xs font-bold rounded-bl-2xl uppercase tracking-wider">
              Recommended
            </div>

            <h3 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-4xl font-extrabold text-white mb-8 pb-4 border-b border-white/10">
              BitDiff01
            </h3>

            <div className="space-y-8">
              {points.map((p) => (
                <div key={p.titleBitDiff01} className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-[#3f2fee]/20 border border-[#3f2fee] text-[#ebfe5b] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-[#ebfe5b]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1">{p.titleBitDiff01}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{p.descBitDiff01}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Traditional Agency Column */}
          <div className="rounded-3xl bg-[#0f0f0f] border border-white/10 p-8 sm:p-12 opacity-80 hover:opacity-100 transition-opacity">
            <h3 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-4xl font-extrabold text-gray-400 mb-8 pb-4 border-b border-white/10">
              Traditional Agency
            </h3>

            <div className="space-y-8">
              {points.map((p) => (
                <div key={p.titleTraditional} className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-300 mb-1">{p.titleTraditional}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{p.descTraditional}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

