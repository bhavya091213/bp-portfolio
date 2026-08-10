import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { personal } from "@/data/personal";
import { beatPlaylist } from "@/data/beats";
import { useAudio } from "@/hooks/useAudio";
import HalftoneHero from "@/components/ui/HalftoneHero";
import ParticleWave from "@/components/ui/ParticleWave";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [playlistOpen, setPlaylistOpen] = useState(false);
  const {
    playing,
    muted,
    volume,
    currentIndex,
    currentTrack,
    playlist,
    shuffleEnabled,
    togglePlay,
    toggleMute,
    toggleShuffle,
    changeVolume,
    selectTrack,
    getBass,
  } = useAudio(beatPlaylist);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.18,
        ease: "power3.out",
        delay: 0.3,
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Audio-reactive halftone dots */}
      <HalftoneHero getBass={getBass} />

      {/* Audio-reactive particle wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[35%] pointer-events-none">
        <ParticleWave getBass={getBass} />
      </div>

      {/* Scan line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute left-0 right-0 h-px bg-white/5 animate-scan"
          style={{ boxShadow: "0 0 15px rgba(255,255,255,0.05)" }}
        />
      </div>

      {/* Ambient bloom light sources */}
      <div
        className="bloom-blob w-[45vw] h-[45vw] max-w-[700px] max-h-[700px] -top-[10%] -left-[10%]"
        style={{ background: "radial-gradient(circle, rgba(232,152,94,0.18) 0%, transparent 70%)" }}
      />
      <div
        className="bloom-blob w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] -bottom-[15%] -right-[5%]"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)" }}
      />

      {/* Dark center for text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 55% 45% at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 80%)",
        }}
      />

      {/* Content */}
      <div className="section-container text-center relative z-10">
        <div className="hero-anim mb-4">
          <span className="inline-block font-mono text-xs sm:text-sm text-white/60 border border-white/20 rounded-full px-4 py-1.5 tracking-widest uppercase bg-black/50 backdrop-blur-sm">
            {personal.headline}
          </span>
        </div>

        <h1 className="hero-anim font-hero text-7xl sm:text-8xl md:text-[9rem] lg:text-[11rem] xl:text-[13rem] 2xl:text-[16rem] text-white leading-[0.9] mb-4 tracking-tight text-glow-strong">
          BHAVYA
        </h1>
        <h1 className="hero-anim font-hero text-7xl sm:text-8xl md:text-[9rem] lg:text-[11rem] xl:text-[13rem] 2xl:text-[16rem] leading-[0.9] mb-8 tracking-tight text-white/80 text-glow-strong">
          PATEL
        </h1>

        <p className="hero-anim font-mono text-sm md:text-base xl:text-lg text-white/50 mb-10 tracking-[0.25em] uppercase">
          {personal.tagline}
        </p>

        <div className="hero-anim flex items-center justify-center gap-8">
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-sm text-white/40 hover:text-white transition-all duration-300 font-mono">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            GitHub
          </a>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-sm text-white/40 hover:text-white transition-all duration-300 font-mono">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            LinkedIn
          </a>
          <a href={`mailto:${personal.email}`} className="group flex items-center gap-2 text-sm text-white/40 hover:text-white transition-all duration-300 font-mono">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
            Email
          </a>
        </div>
      </div>

      {/* Audio controls - bottom left */}
      <div className="absolute bottom-6 left-6 z-20">
        <div className="relative flex flex-wrap items-center gap-2 sm:gap-3">
          {!playing && (
            <span className="hidden animate-pulse rounded-full border border-white/20 bg-black/70 px-3 py-1.5 font-mono text-sm font-bold text-white sm:block">
              Press Play - beats by me
            </span>
          )}

          <button
            onClick={togglePlay}
           
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-sm transition-all hover:border-white/60 sm:h-10 sm:w-10"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" /></svg>
            ) : (
              <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            )}
          </button>

          <button
            onClick={toggleMute}
           
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white backdrop-blur-sm transition-all hover:border-white/60 sm:h-10 sm:w-10"
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" /></svg>
            )}
          </button>

          <button
            onClick={toggleShuffle}
           
            className={`flex h-9 w-9 items-center justify-center rounded-full border bg-black/60 text-white backdrop-blur-sm transition-all sm:h-10 sm:w-10 ${
              shuffleEnabled ? "border-white bg-white/15" : "border-white/30 hover:border-white/60"
            }`}
            aria-label={shuffleEnabled ? "Disable shuffle" : "Enable shuffle"}
            aria-pressed={shuffleEnabled}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 3.75h3v3m0-3-5.5 5.5M3.75 6.75H8.5l3.25 3.25m0 0L14 12.25m-2.25-2.25-2.5 2.5m0 0-2.5 2.5H3.75m13.5 0h3v3m0-3-5.5-5.5" />
            </svg>
          </button>

          <button
            onClick={() => setPlaylistOpen((open) => !open)}
           
           
            className={`flex h-9 w-9 items-center justify-center rounded-full border bg-black/60 text-white backdrop-blur-sm transition-all sm:h-10 sm:w-10 ${
              playlistOpen ? "border-white bg-white/15" : "border-white/30 hover:border-white/60"
            }`}
            aria-label={playlistOpen ? "Close playlist" : "Open playlist"}
            aria-expanded={playlistOpen}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6.75h15M4.5 12h15M4.5 17.25h15" />
            </svg>
          </button>

          <input
            type="range"
            min={0} max={1} step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => changeVolume(parseFloat(e.target.value))}
            className="h-1 w-16 appearance-none rounded-full bg-white/20 outline-none sm:w-24 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
          />

          {currentTrack && (
            <span className="hidden rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55 lg:block">
              {currentTrack.title}
            </span>
          )}

          {playlistOpen && (
            <div className="absolute bottom-full left-0 mb-3 w-[min(20rem,calc(100vw-3rem))] rounded-2xl border border-white/15 bg-black/85 p-3 shadow-2xl backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/45">Playlist</p>
                  <p className="text-sm text-white/75">Pick a beat or leave shuffle on.</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                  {shuffleEnabled ? "Shuffle on" : `${playlist.length} beats`}
                </span>
              </div>

              <div className="space-y-2">
                {playlist.map((track, index) => {
                  const isActive = currentIndex === index;
                  const statusLabel = isActive ? (playing ? "Playing" : "Selected") : null;

                  return (
                    <button
                      key={track.src}
                     
                      onClick={() => {
                        selectTrack(index);
                        setPlaylistOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-all ${
                        isActive
                          ? "border-white/30 bg-white/10 text-white"
                          : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/40">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm">{track.title}</span>
                      </span>

                      {statusLabel && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scroll indicator - bottom right, bold and visible */}
      <div className="hero-anim absolute bottom-6 right-6 z-20 flex items-center gap-3">
        <span className="text-white font-mono text-sm font-bold tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full animate-float" />
        </div>
      </div>
    </section>
  );
}
