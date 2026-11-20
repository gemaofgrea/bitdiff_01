"use client";

export function TeamSection() {
  const teamMoments = [
    {
      title: "Designers sharing ideas",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6ad5a8fc1dbb5402510ba07c_wavespace-designers-reviewing-product-design.avif",
      location: "San Francisco Lab",
    },
    {
      title: "Behind the brainchild",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6ad5eb107791e5c807c189af_shahid-miah-ceo-of-wavespace.avif",
      location: "Executive Retreat",
    },
    {
      title: "Buffet night & celebration",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6ad5eb129f166a15b5d9577e_wavespace-team-buffet-night.avif",
      location: "Quarterly Summit",
    },
    {
      title: "Remote squad sprint",
      image:
        "https://cdn.prod.website-files.com/6655d16113e6966ef4eb1041/6a02b54bad61021be70a5b9b_wavespace-design-agency%20(1).avif",
      location: "Global Studio",
    },
  ];

  return (
    <section id="team" className="py-20 sm:py-32 bg-[#000012] text-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00d2ff] mb-3">
              <span>/ The People Behind The Work</span>
            </div>
            <h2 className="font-['Guminert_New',Arial,sans-serif] text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.15] max-w-2xl">
              Meet the team behind every{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">
                shipped product
              </span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm sm:text-base leading-relaxed">
            30+ world-class product designers, UX researchers, front-end architects, and Webflow
            masters collaborating across 10 global hubs.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Gallery Marquee */}
      <div className="relative w-full overflow-hidden flex gap-6 select-none">
        <div className="flex shrink-0 items-center gap-6 animate-[marqueeLeft_45s_linear_infinite] hover:[animation-play-state:paused]">
          {[...teamMoments, ...teamMoments].map((moment, idx) => (
            <div
              key={`team-moment-${idx}`}
              className="relative w-[340px] sm:w-[420px] aspect-[4/3] rounded-3xl overflow-hidden group bg-[#111124] border border-white/10"
            >
              <img
                src={moment.image}
                alt={moment.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs font-semibold text-[#00d2ff] uppercase tracking-wider mb-1">
                  {moment.location}
                </span>
                <h4 className="text-lg font-bold text-white">{moment.title}</h4>
              </div>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-6 animate-[marqueeLeft_45s_linear_infinite] hover:[animation-play-state:paused]" aria-hidden="true">
          {[...teamMoments, ...teamMoments].map((moment, idx) => (
            <div
              key={`team-moment-clone-${idx}`}
              className="relative w-[340px] sm:w-[420px] aspect-[4/3] rounded-3xl overflow-hidden group bg-[#111124] border border-white/10"
            >
              <img
                src={moment.image}
                alt={moment.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs font-semibold text-[#00d2ff] uppercase tracking-wider mb-1">
                  {moment.location}
                </span>
                <h4 className="text-lg font-bold text-white">{moment.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

