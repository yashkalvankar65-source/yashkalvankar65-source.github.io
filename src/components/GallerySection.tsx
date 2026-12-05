import {MouseEvent, useEffect, useRef, useState} from 'react';
import {useReducedMotion} from 'motion/react';
import {Expand, ImagePlus} from 'lucide-react';
import {ArtworkCategory, ArtworkItem} from '../data/artworks';

interface GallerySectionProps {
  artworks: ArtworkItem[];
  customPreviews: Record<string, string>;
  onSelectArtwork: (artwork: ArtworkItem) => void;
}

type FilterOption = 'all' | ArtworkCategory;

const FILTER_TABS: {value: FilterOption; label: string}[] = [
  {value: 'all', label: 'All Works'},
  {value: 'portraiture', label: 'Portraiture & Figure'},
  {value: 'architecture', label: 'Architecture & Form'},
  {value: 'atmosphere', label: 'Nature & Atmosphere'},
];

const FLOAT_CLASSES: Record<string, string> = {
  'echoes-in-graphite': 'animate-float-frame-1',
  'nocturne-cathedral': 'animate-float-frame-2',
  'hands-in-repose': 'animate-float-frame-3',
  'botanical-nocturne': 'animate-float-frame-4',
  'the-quiet-drift': 'animate-float-frame-5',
  'sculptural-fragment': 'animate-float-frame-6',
};

const STAGGER_DELAY_CLASSES = [
  'delay-0',
  'delay-100',
  'delay-200',
  'delay-300',
  'delay-[400ms]',
  'delay-500',
];

const PARALLAX_SPEEDS: Record<string, number> = {
  'echoes-in-graphite': -34, // Foreground featured 1
  'nocturne-cathedral': -30, // Foreground featured 2
  'hands-in-repose': 18,     // Mid depth
  'sculptural-fragment': 20, // Mid depth
  'botanical-nocturne': 38,  // Deep depth
  'the-quiet-drift': 34,     // Deep depth
};

interface ArtworkCardProps {
  artwork: ArtworkItem;
  previewSrc?: string;
  sizeVariant: 'main-tall' | 'main-wide' | 'secondary-compact';
  staggerIndex: number;
  registerParallaxNode: (id: string, node: HTMLDivElement | null) => void;
  onSelect: (artwork: ArtworkItem) => void;
}

function ArtworkCard({
  artwork,
  previewSrc,
  sizeVariant,
  staggerIndex,
  registerParallaxNode,
  onSelect,
}: ArtworkCardProps) {
  const [hasError, setHasError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const revealRef = useRef<HTMLElement | null>(null);
  const tiltRef = useRef<HTMLButtonElement | null>(null);

  // IntersectionObserver for staggered scroll-triggered entrance
  useEffect(() => {
    const node = revealRef.current;
    if (!node) return;
    if (shouldReduceMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {threshold: 0.12, rootMargin: '0px 0px -40px 0px'},
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const resolvedSrc = previewSrc ?? artwork.imageSrc;
  const isCustom = Boolean(previewSrc);
  const floatClass = shouldReduceMotion ? '' : FLOAT_CLASSES[artwork.id] ?? 'animate-float-frame-1';

  const heightClass =
    sizeVariant === 'main-tall'
      ? 'aspect-[3/4] lg:aspect-auto lg:h-[610px]'
      : sizeVariant === 'main-wide'
        ? 'aspect-[4/3] lg:aspect-auto lg:h-[520px]'
        : artwork.aspectClass === 'aspect-[3/4]'
          ? 'aspect-[4/5] lg:h-[295px]'
          : artwork.aspectClass === 'aspect-[4/3]'
            ? 'aspect-[4/3] lg:h-[245px]'
            : 'aspect-square lg:h-[275px]';

  // Featured frames are visually brighter; secondary surrounding frames sit slightly recessed
  const imageToneClass = artwork.isMainFeature
    ? 'opacity-100 brightness-[1.06] contrast-[1.03]'
    : 'opacity-82 brightness-90 group-hover:opacity-100 group-hover:brightness-100';

  const handlePointerMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || !tiltRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }
    const rect = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotX = (-py * 8).toFixed(2);
    const rotY = (px * 8).toFixed(2);
    tiltRef.current.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.025, 1.025, 1.025)`;
  };

  const handlePointerLeave = () => {
    if (!tiltRef.current) return;
    tiltRef.current.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    /* Layer 1: rAF Scroll-Linked Parallax Depth Plane */
    <div
      ref={(node) => registerParallaxNode(artwork.id, node)}
      className={`relative will-change-transform ${artwork.isMainFeature ? 'z-20' : 'z-10'}`}
    >
      {/* Layer 2: IntersectionObserver Staggered Blur-to-Focus Reveal */}
      <article
        ref={revealRef}
        className={`relative [perspective:1100px] transition-[opacity,transform,filter] duration-[950ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          shouldReduceMotion ? '' : STAGGER_DELAY_CLASSES[staggerIndex] ?? 'delay-0'
        } ${
          isVisible
            ? 'opacity-100 translate-y-0 scale-100 blur-0'
            : 'opacity-0 translate-y-12 scale-95 blur-[6px]'
        }`}
      >
        {/* Layer 3: Continuous Independent 3D CSS Floating Frame */}
        <div className={`relative [transform-style:preserve-3d] ${floatClass}`}>
          {/* Animated Violet Lighting Behind Frames (Stronger on Foreground Featured Works) */}
          {artwork.isMainFeature ? (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none -inset-5 absolute rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.44)_0%,rgba(124,58,237,0.22)_48%,transparent_75%)] blur-2xl animate-violet-aura"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none -inset-[1.5px] absolute rounded-xl bg-gradient-to-br from-[#C4B5FD]/65 via-[#8B5CF6]/25 to-[#A855F7]/60 opacity-90"
              />
            </>
          ) : (
            <div
              aria-hidden="true"
              className="pointer-events-none -inset-2.5 absolute rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.18),transparent_72%)] blur-xl opacity-75"
            />
          )}

          {/* Layer 4: Interactive 3D Pointer Tilt Physical Frame */}
          <button
            ref={tiltRef}
            type="button"
            onMouseMove={handlePointerMove}
            onMouseLeave={handlePointerLeave}
            onClick={() => onSelect(artwork)}
            aria-label={`View ${artwork.title}, ${artwork.medium}`}
            className={`group relative w-full ${heightClass} rounded-xl overflow-hidden border bg-[#0E0E13] text-left block cursor-pointer transition-[transform,box-shadow,border-color] duration-300 ease-out active:scale-[0.985] ring-1 ring-inset ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
              artwork.isMainFeature
                ? 'border-[#C4B5FD]/55 shadow-[0_34px_85px_-14px_rgba(0,0,0,0.98),0_0_72px_-8px_rgba(168,85,247,0.58)] hover:border-[#E9D5FF]/85 hover:shadow-[0_40px_96px_-10px_rgba(0,0,0,0.98),0_0_92px_-4px_rgba(168,85,247,0.82)]'
                : 'border-[#2E2A40] shadow-[0_26px_58px_-18px_rgba(0,0,0,0.95),0_0_32px_-12px_rgba(124,58,237,0.24)] hover:border-[#8B5CF6]/80 hover:shadow-[0_30px_68px_-14px_rgba(0,0,0,0.96),0_0_54px_-6px_rgba(139,92,246,0.52)]'
            }`}
          >
            {!hasError ? (
              <img
                src={resolvedSrc}
                alt={`${artwork.title} — ${artwork.medium}`}
                referrerPolicy="no-referrer"
                onError={() => setHasError(true)}
                className={`w-full h-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] ${imageToneClass}`}
              />
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-br ${artwork.fallbackGradient} flex flex-col items-center justify-center p-6 text-center`}
              >
                <ImagePlus className="w-7 h-7 text-[#8B5CF6] mb-3 opacity-80" />
                <span className="font-display text-xl text-[#F4F2F8]">{artwork.title}</span>
                <span className="text-xs text-[#A8A3B8] mt-1">{artwork.plateNumber}</span>
              </div>
            )}

            {/* Measured Contrast Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
            />

            {/* Continuous Diagonal Purple Light Sweep on Featured Foreground Frames */}
            {artwork.isMainFeature && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#D8B4FE]/22 to-transparent ${
                  artwork.id === 'echoes-in-graphite'
                    ? 'animate-light-sweep'
                    : 'animate-light-sweep-delayed'
                }`}
              />
            )}

            {/* Hover Rim Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(125deg,rgba(216,180,254,0.16)_0%,transparent_45%,rgba(168,85,247,0.24)_100%)]"
            />

            {/* Top-Right Expand Affordance */}
            <div className="absolute top-4 right-4 w-9 h-9 rounded-md bg-[#060608]/80 border border-[#2A263A] text-[#F4F2F8] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <Expand className="w-4 h-4 text-[#C4B5FD]" />
            </div>

            {/* Bottom Exhibition Caption (Unboxed Metadata) */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4B5FD]">
                <span>{artwork.plateNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{artwork.isMainFeature ? 'Foreground Feature' : artwork.categoryLabel}</span>
                {isCustom && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#E9D5FF]">Custom Preview</span>
                  </>
                )}
              </div>
              <h3
                className={`font-display font-medium text-[#F4F2F8] mt-1 ${
                  artwork.isMainFeature ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {artwork.title}
              </h3>
              <p className="text-xs text-[#A8A3B8] mt-1 truncate">
                {artwork.medium} · {artwork.year}
              </p>
            </div>
          </button>
        </div>
      </article>
    </div>
  );
}

export default function GallerySection({
  artworks,
  customPreviews,
  onSelectArtwork,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [headerVisible, setHeaderVisible] = useState(false);
  const galleryRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const parallaxNodesRef = useRef<Record<string, HTMLDivElement | null>>({});
  const shouldReduceMotion = useReducedMotion();

  const registerParallaxNode = (id: string, node: HTMLDivElement | null) => {
    parallaxNodesRef.current[id] = node;
  };

  // IntersectionObserver for Gallery Header reveal
  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;
    if (shouldReduceMotion) {
      setHeaderVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHeaderVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {threshold: 0.15},
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  // Efficient rAF scroll-linked parallax moving foreground & surrounding frames at distinct speeds
  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const section = galleryRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      // Normalized progress [-1 .. +1] centered when gallery is mid-viewport
      const centerOffset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / (viewportH + rect.height);
      const clamped = Math.max(-1, Math.min(1, centerOffset));

      Object.entries(parallaxNodesRef.current).forEach(([id, node]) => {
        if (!node) return;
        const speed = PARALLAX_SPEEDS[id] ?? 0;
        node.style.transform = `translate3d(0, ${(clamped * speed).toFixed(1)}px, 0)`;
      });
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
  }, [shouldReduceMotion, filter]);

  const filteredArtworks =
    filter === 'all' ? artworks : artworks.filter((item) => item.category === filter);

  // Explicit asymmetrical mapping for the 6 curated exhibition frames
  const plate1 = artworks[0]; // Foreground Featured 1 (Large Tall)
  const plate2 = artworks[1]; // Foreground Featured 2 (Large Wide)
  const plate3 = artworks[2]; // Surrounding Frame (Upper Left Square)
  const plate4 = artworks[3]; // Surrounding Frame (Upper Left Portrait)
  const plate5 = artworks[4]; // Surrounding Frame (Lower Right Landscape)
  const plate6 = artworks[5]; // Surrounding Frame (Lower Right Square)

  return (
    <section
      ref={galleryRef}
      id="gallery"
      className="py-24 md:py-32 border-b border-[#23232F] overflow-x-clip relative bg-[#060608]"
    >
      {/* Volumetric Exhibition Room Purple Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[18%] w-[420px] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.22),transparent_72%)] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] right-[12%] w-[480px] h-[540px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.18),transparent_72%)] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[12%] w-[520px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(109,40,217,0.2),transparent_72%)] blur-[130px]"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <div
          ref={headerRef}
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16 md:mb-24 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            headerVisible
              ? 'opacity-100 translate-y-0 blur-0'
              : 'opacity-0 translate-y-6 blur-[6px]'
          }`}
        >
          <div className="max-w-2xl">
            <div className="text-xs sm:text-sm font-medium tracking-wide text-[#C4B5FD] mb-3">
              3D Floating Exhibition · 06 Curated Works
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F4F2F8] [text-wrap:balance]">
              Selected Sketches &amp; Studies
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A8A3B8] leading-relaxed">
              Two luminous centerpieces float forward in violet exhibition light, surrounded by
              four suspended charcoal and ink studies at staggered spatial depths.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter artworks by discipline"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#0E0E13] border border-[#23232F] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.value)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    active
                      ? 'bg-[#7C3AED] text-white shadow-[0_0_20px_-6px_rgba(139,92,246,0.65)]'
                      : 'text-[#A8A3B8] hover:text-[#F4F2F8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical 3D Floating Exhibition Composition */}
        {filter === 'all' ? (
          <div className="space-y-12 lg:space-y-20">
            {/* Upper Gallery Room: Two Surrounding Frames (Left) + Foreground Featured Plate 01 (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-12 lg:pt-6">
                <div className="lg:pr-8">
                  <ArtworkCard
                    artwork={plate3}
                    previewSrc={customPreviews[plate3.id]}
                    sizeVariant="secondary-compact"
                    staggerIndex={1}
                    registerParallaxNode={registerParallaxNode}
                    onSelect={onSelectArtwork}
                  />
                </div>
                <div className="lg:pl-14">
                  <ArtworkCard
                    artwork={plate4}
                    previewSrc={customPreviews[plate4.id]}
                    sizeVariant="secondary-compact"
                    staggerIndex={2}
                    registerParallaxNode={registerParallaxNode}
                    onSelect={onSelectArtwork}
                  />
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <ArtworkCard
                  artwork={plate1}
                  previewSrc={customPreviews[plate1.id]}
                  sizeVariant="main-tall"
                  staggerIndex={0}
                  registerParallaxNode={registerParallaxNode}
                  onSelect={onSelectArtwork}
                />
              </div>
            </div>

            {/* Lower Gallery Room: Foreground Featured Plate 02 (Left) + Two Surrounding Frames (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <ArtworkCard
                  artwork={plate2}
                  previewSrc={customPreviews[plate2.id]}
                  sizeVariant="main-wide"
                  staggerIndex={3}
                  registerParallaxNode={registerParallaxNode}
                  onSelect={onSelectArtwork}
                />
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 lg:gap-12 lg:pb-6">
                <div className="lg:pl-10">
                  <ArtworkCard
                    artwork={plate5}
                    previewSrc={customPreviews[plate5.id]}
                    sizeVariant="secondary-compact"
                    staggerIndex={4}
                    registerParallaxNode={registerParallaxNode}
                    onSelect={onSelectArtwork}
                  />
                </div>
                <div className="lg:pr-12">
                  <ArtworkCard
                    artwork={plate6}
                    previewSrc={customPreviews[plate6.id]}
                    sizeVariant="secondary-compact"
                    staggerIndex={5}
                    registerParallaxNode={registerParallaxNode}
                    onSelect={onSelectArtwork}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {filteredArtworks.map((artwork, index) => (
              <div
                key={artwork.id}
                className={artwork.isMainFeature ? 'md:col-span-7' : 'md:col-span-5'}
              >
                <ArtworkCard
                  artwork={artwork}
                  previewSrc={customPreviews[artwork.id]}
                  sizeVariant={
                    artwork.isMainFeature
                      ? artwork.aspectClass === 'aspect-[3/4]'
                        ? 'main-tall'
                        : 'main-wide'
                      : 'secondary-compact'
                  }
                  staggerIndex={index}
                  registerParallaxNode={registerParallaxNode}
                  onSelect={onSelectArtwork}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
