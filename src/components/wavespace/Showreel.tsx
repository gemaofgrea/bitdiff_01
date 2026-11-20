"use client";

import { useState, useRef } from "react";
import { Play, Volume2, VolumeX, Maximize2 } from "lucide-react";

export function Showreel() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section className="relative py-8 sm:py-12 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-black aspect-video sm:aspect-[21/9] shadow-2xl group border-0">
          <video
            ref={videoRef}
            src="https://d20nq15pdc4uu8.cloudfront.net/Wavespace+-+UI%3AUX+design+for+future+unicorns+.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />

          {/* Floating Overlay Controls */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-between p-6 sm:p-10 pointer-events-none">
            {/* Top Bar */}
            <div className="flex items-center justify-between pointer-events-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white text-xs font-semibold tracking-wider uppercase">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                BitDiff01 2026 Showreel
              </div>

              <button
                onClick={toggleMute}
                className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/60 transition"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Center Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
              <button
                onClick={togglePlay}
                className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-lg border border-white/30 text-white font-semibold text-sm shadow-2xl transition-all duration-300 hover:scale-110 group/btn"
              >
                <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-md">
                  <Play className="w-3.5 h-3.5 fill-black ml-0.5" />
                </div>
                <span>{isPlaying ? "PAUSE REEL" : "PLAY REEL"}</span>
              </button>
            </div>

            {/* Bottom Tagline */}
            <div className="pointer-events-auto flex items-end justify-between">
              <div>
                <p className="text-white font-bold text-lg sm:text-xl tracking-tight">
                  Bold UX design, billion-dollar proof.
                </p>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Full stack digital products engineered for scale & conversion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

