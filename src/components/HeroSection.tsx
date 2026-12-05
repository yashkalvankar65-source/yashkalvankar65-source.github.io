import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowDown, ArrowDownRight, ArrowUpRight, Sparkles} from 'lucide-react';
import {ArtworkItem, INSTAGRAM_URL} from '../data/artworks';

interface HeroSectionProps {
  featuredWorks: ArtworkItem[];
  onExploreGallery: () => void;
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

const HEADLINE_LINES = [
  ['Every', 'Sketch'],
  ['Tells', 'a', 'Story.'],
];

const LIGHT_PARTICLES = [
  'top-[14%] left-[7%] w-1.5 h-1.5 animate-particle-1',
  'top-[24%] left-[24%] w-1 h-1 animate-particle-2',
  'top-[18%] left-[48%] w-2 h-2 animate-particle-3',
  'top-[38%] left-[12%] w-1 h-1 animate-particle-2',
  'top-[52%] left-[34%] w-1.5 h-1.5 animate-particle-1',
  'top-[28%] right-[14%] w-1.5 h-1.5 animate-particle-3',
  'top-[62%] right-[24%] w-2 h-2 animate-particle-1',
  'bottom-[26%] left-[44%] w-1 h-1 animate-particle-2',
  'bottom-[18%] left-[18%] w-1.5 h-1.5 animate-particle-3',
  'top-[46%] right-[8%] w-1 h-1 animate-particle-2',
  'top-[74%] left-[56%] w-1.5 h-1.5 animate-particle-1',
  'top-[12%] right-[32%] w-1 h-1 animate-particle-3',
];

export default function HeroSection({
  featuredWorks,
  onExploreGallery,
  onSelectArtwork,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});
  const heroRef = useRef<HTMLElement | null>(null);
  const auroraLayerRef = useRef<HTMLDivElement | null>(null);
  const orbLayerRef = useRef<HTMLDivElement | null>(null);
  const plateLayerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Efficient rAF-throttled layered scroll parallax
  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const heroEl = heroRef.current;
      if (!heroEl) return;

      const scrollY = window.scrollY;
      const heroHeight = heroEl.offsetHeight || window.innerHeight;
      const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1.4);

      if (auroraLayerRef.current) {
        auroraLayerRef.current.style.transform = `translate3d(0, ${(progress * 110).toFixed(1)}px, 0)`;
      }
      if (orbLayerRef.current) {
        orbLayerRef.current.style.transform = `translate3d(0, ${(progress * 65).toFixed(1)}px, 0)`;
      }
      if (plateLayerRef.current) {
        plateLayerRef.current.style.transform = `translate3d(0, ${(-progress * 32).toFixed(1)}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    updateParallax();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  const activeWork = featuredWorks[activeIndex] ?? featuredWorks[0];

  // Compute running character index across lines for seamless char-by-char stagger
  let runningCharIdx = 0;

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 md:pt-28 md:pb-20 overflow-hidden bg-[#050408]"
    >
      {/* LAYER 1: Flowing Atmospheric Purple Aurora Stage (Parallax Depth 1) */}
      <div
        ref={auroraLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {/* Main sweeping purple aurora cloud */}
        <div className="absolute -top-32 right-[-14%] w-[860px] h-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.44)_0%,rgba(109,40,217,0.22)_42%,transparent_72%)] blur-[90px] animate-aurora-main" />

        {/* Secondary deep orchid/indigo aurora veil */}
        <div className="absolute top-[12%] -left-[18%] w-[780px] h-[580px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.34)_0%,rgba(76,29,149,0.2)_45%,transparent_74%)] blur-[105px] animate-aurora-secondary" />

        {/* Flowing luminous purple aurora ribbon */}
        <div className="absolute top-[22%] left-[10%] w-[84vw] max-w-[1060px] h-[240px] rounded-full bg-gradient-to-r from-[#4C1D95]/0 via-[#8B5CF6]/35 to-[#C084FC]/22 blur-[85px] animate-aurora-ribbon" />
      </div>

      {/* LAYER 2: Luminous Drifting Purple Orbs & Floating Light Particles (Parallax Depth 2) */}
      <div
        ref={orbLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-transform"
      >
        {/* Glowing 3D Sculpted Purple Light Orb — Upper Left */}
        <div className="hidden sm:block absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(196,181,253,0.45)_0%,rgba(124,58,237,0.34)_38%,rgba(30,14,56,0.8)_78%,transparent_100%)] shadow-[0_0_90px_rgba(139,92,246,0.4)] blur-[2px] opacity-80 animate-hero-orb-a" />

        {/* Glowing Center-Left Diffuse Spotlight Orb */}
        <div className="absolute top-[38%] left-[18%] w-72 h-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.38)_0%,rgba(109,40,217,0.16)_46%,transparent_72%)] blur-[36px] animate-hero-orb-b" />

        {/* Glowing Foreground-Right Purple Orb */}
        <div className="absolute -bottom-20 right-[6%] w-72 h-72 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(216,180,254,0.38)_0%,rgba(124,58,237,0.28)_42%,rgba(24,10,46,0.85)_80%,transparent_100%)] shadow-[0_0_100px_rgba(168,85,247,0.35)] blur-[3px] opacity-75 animate-hero-orb-c" />

        {/* Moving Background Light Particles */}
        {LIGHT_PARTICLES.map((posClass, idx) => (
          <span
            key={idx}
            className={`absolute rounded-full bg-[#D8B4FE]/75 shadow-[0_0_14px_rgba(168,85,247,0.95)] ${posClass}`}
          />
        ))}
      </div>

      {/* Main Hero Exhibition Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Character-by-Character Blur-to-Focus Headline & Delayed Subtitle */}
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <motion.div
              initial={
                shouldReduceMotion
                  ? {opacity: 0}
                  : {opacity: 0, y: 16, filter: 'blur(8px)'}
              }
              animate={
                shouldReduceMotion
                  ? {opacity: 1}
                  : {opacity: 1, y: 0, filter: 'blur(0px)'}
              }
              transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm tracking-wide text-[#A8A3B8] mb-6"
            >
              <span className="text-[#C4B5FD] font-medium">Digital Art Exhibition</span>
              <span aria-hidden="true">·</span>
              <span>Curated Works by YASH</span>
              <span aria-hidden="true">·</span>
              <span>2025 – 2026 Collection</span>
            </motion.div>

            {/* Dramatic Character-by-Character Staggered Blur-to-Focus Reveal */}
            <h1
              aria-label="Every Sketch Tells a Story."
              className="font-display text-5xl sm:text-6xl xl:text-[5.5rem] font-medium leading-[1.04] tracking-tight text-[#F4F2F8]"
            >
              {HEADLINE_LINES.map((words, lineIdx) => (
                <span key={lineIdx} aria-hidden="true" className="block pb-[0.06em]">
                  {words.map((word, wordIdx) => (
                    <span
                      key={word + wordIdx}
                      className="inline-block whitespace-nowrap mr-[0.26em]"
                    >
                      {word.split('').map((char, charOffset) => {
                        const globalIdx = runningCharIdx++;
                        return (
                          <motion.span
                            key={`${char}-${charOffset}`}
                            className="inline-block"
                            initial={
                              shouldReduceMotion
                                ? {opacity: 0}
                                : {
                                    opacity: 0,
                                    y: 36,
                                    scale: 0.9,
                                    filter: 'blur(14px)',
                                  }
                            }
                            animate={
                              shouldReduceMotion
                                ? {opacity: 1}
                                : {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    filter: 'blur(0px)',
                                  }
                            }
                            transition={{
                              duration: 0.68,
                              delay: 0.1 + globalIdx * 0.028,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            {/* Subtitle Appears After Main Heading */}
            <motion.p
              initial={
                shouldReduceMotion
                  ? {opacity: 0}
                  : {opacity: 0, y: 24, filter: 'blur(10px)'}
              }
              animate={
                shouldReduceMotion
                  ? {opacity: 1}
                  : {opacity: 1, y: 0, filter: 'blur(0px)'}
              }
              transition={{duration: 0.85, delay: 0.92, ease: [0.16, 1, 0.3, 1]}}
              className="mt-5 font-display italic text-2xl sm:text-3xl text-[#C4B5FD]"
            >
              Welcome to my creative world.
            </motion.p>

            {/* Artist Introduction Copy */}
            <motion.p
              initial={
                shouldReduceMotion
                  ? {opacity: 0}
                  : {opacity: 0, y: 20, filter: 'blur(8px)'}
              }
              animate={
                shouldReduceMotion
                  ? {opacity: 1}
                  : {opacity: 1, y: 0, filter: 'blur(0px)'}
              }
              transition={{duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1]}}
              className="mt-6 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#A8A3B8]"
            >
              I am <span className="text-[#F4F2F8] font-medium">Yash</span>, a visual artist
              drawn to the quiet tension between deep shadow and delicate line. Working
              primarily in charcoal, graphite, and archival ink, each study captures a paused
              breath, an architectural memory, or a fleeting emotion.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.75, delay: 1.24, ease: [0.16, 1, 0.3, 1]}}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{scale: 1.03}}
                whileTap={{scale: 0.97}}
                transition={{duration: 0.16}}
                onClick={onExploreGallery}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#8B5CF6] rounded-md transition-all duration-200 shadow-[0_0_32px_-4px_rgba(139,92,246,0.68)] hover:shadow-[0_0_44px_-2px_rgba(168,85,247,0.9)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
              >
                <span>Enter the Gallery</span>
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              <motion.a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.16}}
                className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[44px] text-sm font-medium text-[#F4F2F8] border border-[#2A263A] bg-[#0E0E13]/90 hover:border-[#8B5CF6]/70 hover:text-[#C4B5FD] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <span>@yash_kalvankar</span>
                <ArrowUpRight className="w-4 h-4 text-[#A855F7]" />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Artwork Slowly Emerging with Scale, Opacity, Continuous Breathing & Violet Sweep */}
          <div ref={plateLayerRef} className="lg:col-span-5 flex flex-col relative will-change-transform">
            <motion.div
              initial={
                shouldReduceMotion
                  ? {opacity: 0}
                  : {opacity: 0, scale: 0.86, y: 24, filter: 'blur(12px)'}
              }
              animate={
                shouldReduceMotion
                  ? {opacity: 1}
                  : {opacity: 1, scale: 1, y: 0, filter: 'blur(0px)'}
              }
              transition={{duration: 1.25, delay: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="relative flex flex-col"
            >
              {/* Animated Violet Halo Behind Featured Hero Artwork */}
              <div
                aria-hidden="true"
                className="pointer-events-none -inset-5 absolute rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.42),rgba(109,40,217,0.16)_52%,transparent_75%)] blur-2xl animate-violet-aura"
              />

              <div className="relative animate-hero-breathe">
                <div className="relative min-h-[390px] sm:min-h-[450px] lg:min-h-[520px] rounded-xl overflow-hidden border border-[#A855F7]/45 bg-[#0E0E13] group shadow-[0_32px_80px_-16px_rgba(0,0,0,0.98),0_0_65px_-10px_rgba(139,92,246,0.5)] hover:border-[#C4B5FD]/80 transition-all duration-500">
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={activeWork.id}
                      type="button"
                      initial={{opacity: 0, scale: 1.05}}
                      animate={{opacity: 1, scale: 1}}
                      exit={{opacity: 0, scale: 0.97}}
                      transition={{duration: 0.52, ease: [0.16, 1, 0.3, 1]}}
                      whileTap={{scale: 0.99}}
                      onClick={() => onSelectArtwork(activeWork)}
                      aria-label={`Inspect featured artwork ${activeWork.title}`}
                      className="w-full h-full min-h-[390px] sm:min-h-[450px] lg:min-h-[520px] text-left block relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                    >
                      {!imgErrorMap[activeWork.id] ? (
                        <img
                          src={activeWork.imageSrc}
                          alt={`${activeWork.title} — ${activeWork.medium} by Yash`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrorMap((prev) => ({...prev, [activeWork.id]: true}))
                          }
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${activeWork.fallbackGradient} flex flex-col items-center justify-center p-8 text-center`}
                        >
                          <Sparkles className="w-8 h-8 text-[#A855F7] mb-3 opacity-80" />
                          <span className="font-display text-2xl text-[#F4F2F8]">
                            {activeWork.title}
                          </span>
                        </div>
                      )}

                      {/* Contrast Scrim */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/25 to-transparent"
                      />

                      {/* Automatic Subtle Violet Light Sweep */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C4B5FD]/20 to-transparent animate-light-sweep"
                      />

                      {/* Exhibition Plaque Caption */}
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                        <div>
                          <div className="text-xs text-[#C4B5FD] tracking-wide mb-1">
                            Featured Highlight · {activeWork.plateNumber}
                          </div>
                          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F4F2F8]">
                            {activeWork.title}
                          </h2>
                          <p className="text-xs text-[#A8A3B8] mt-1">
                            {activeWork.medium} · {activeWork.dimensions}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#F4F2F8] border border-[#2A263A] bg-[#060608]/85 px-3 py-1.5 rounded-md whitespace-nowrap shrink-0 group-hover:border-[#8B5CF6]/80 transition-colors">
                          Inspect
                        </span>
                      </div>
                    </motion.button>
                  </AnimatePresence>
                </div>
              </div>

              {/* Plate Switcher between the 2 Main Works */}
              {featuredWorks.length > 1 && (
                <div className="relative mt-4 flex items-center justify-between gap-3 px-1">
                  <span className="text-xs text-[#706B82]">
                    Exhibition Highlight ({activeIndex + 1} of {featuredWorks.length})
                  </span>
                  <div className="flex items-center gap-1.5">
                    {featuredWorks.map((work, idx) => (
                      <button
                        key={work.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View highlight ${work.title}`}
                        className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          idx === activeIndex
                            ? 'bg-[#14141C] text-[#F4F2F8] border border-[#8B5CF6]/70'
                            : 'text-[#A8A3B8] hover:text-[#F4F2F8] border border-transparent'
                        }`}
                      >
                        {work.plateNumber}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Curatorial Strip + Smooth Scroll Transition Cue into Gallery */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, delay: 1.32, ease: [0.16, 1, 0.3, 1]}}
          className="mt-10 lg:mt-14 pt-7 border-t border-[#23232F]/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 flex-1">
            <div>
              <div className="font-display text-2xl text-[#F4F2F8] tabular-nums">06 Plates</div>
              <div className="text-xs text-[#A8A3B8] mt-0.5">3D Floating Exhibition</div>
            </div>
            <div>
              <div className="font-display text-2xl text-[#F4F2F8]">Charcoal &amp; Ink</div>
              <div className="text-xs text-[#A8A3B8] mt-0.5">Primary Mediums</div>
            </div>
            <div>
              <div className="font-display text-2xl text-[#F4F2F8]">Yash Kalvankar</div>
              <div className="text-xs text-[#A8A3B8] mt-0.5">Visual Artist</div>
            </div>
            <div>
              <div className="font-display text-2xl text-[#C4B5FD]">Open Studio</div>
              <div className="text-xs text-[#A8A3B8] mt-0.5">Private Commissions</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreGallery}
            aria-label="Scroll to 3D floating gallery"
            className="hidden sm:inline-flex items-center gap-2 text-xs text-[#C4B5FD] hover:text-white transition-colors cursor-pointer self-start lg:self-center shrink-0"
          >
            <span>Explore Floating Room</span>
            <ArrowDown className="w-4 h-4 animate-scroll-cue" />
          </button>
        </motion.div>
      </div>

      {/* Smooth Cinematic Light Transition Bridge from Hero into Gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-[#060608]"
      />
    </section>
  );
}
