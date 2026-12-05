import {ChangeEvent, useEffect, useRef} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {ArtworkItem} from '../data/artworks';

interface ArtworkLightboxProps {
  artwork: ArtworkItem | null;
  artworks: ArtworkItem[];
  customPreviews: Record<string, string>;
  onClose: () => void;
  onNavigate: (artwork: ArtworkItem) => void;
  onUploadPreview: (artworkId: string, dataUrl: string) => void;
  onResetPreview: (artworkId: string) => void;
  onInquireAboutPiece: (artworkTitle: string) => void;
}

export default function ArtworkLightbox({
  artwork,
  artworks,
  customPreviews,
  onClose,
  onNavigate,
  onUploadPreview,
  onResetPreview,
  onInquireAboutPiece,
}: ArtworkLightboxProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        const idx = artworks.findIndex((item) => item.id === artwork.id);
        const prevIdx = (idx - 1 + artworks.length) % artworks.length;
        onNavigate(artworks[prevIdx]);
      } else if (e.key === 'ArrowRight') {
        const idx = artworks.findIndex((item) => item.id === artwork.id);
        const nextIdx = (idx + 1) % artworks.length;
        onNavigate(artworks[nextIdx]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [artwork, artworks, onClose, onNavigate]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!artwork) return;
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPreview(artwork.id, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const currentIdx = artwork ? artworks.findIndex((item) => item.id === artwork.id) : 0;
  const prevWork = artworks[(currentIdx - 1 + artworks.length) % artworks.length];
  const nextWork = artworks[(currentIdx + 1) % artworks.length];
  const displaySrc = artwork ? customPreviews[artwork.id] ?? artwork.imageSrc : '';
  const hasCustomPreview = artwork ? Boolean(customPreviews[artwork.id]) : false;

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          key="lightbox-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-50 bg-[#060608]/94 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={onClose}
        >
          <motion.div
            key="lightbox-frame"
            initial={{opacity: 0, scale: 0.94, y: 20}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.95, y: 16}}
            transition={{duration: 0.36, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] bg-[#0E0E13] border border-[#23232F] rounded-xl overflow-hidden shadow-[0_32px_96px_-12px_rgba(124,58,237,0.36)] grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Close Button */}
            <motion.button
              type="button"
              whileHover={{scale: 1.06}}
              whileTap={{scale: 0.94}}
              onClick={onClose}
              aria-label="Close exhibition viewer"
              className="absolute top-4 right-4 z-20 w-11 h-11 rounded-md bg-[#060608]/85 border border-[#23232F] text-[#F4F2F8] hover:border-[#8B5CF6]/70 hover:text-[#C4B5FD] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
            >
              <X className="w-5 h-5" />
            </motion.button>

            {/* Left Artwork Viewer with Smooth Plate-Switch Crossfade */}
            <div className="lg:col-span-7 bg-[#060608] flex items-center justify-center p-4 sm:p-8 max-h-[50vh] lg:max-h-[90vh] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.12),transparent_65%)]"
              />
              <AnimatePresence mode="wait">
                <motion.img
                  key={artwork.id + (hasCustomPreview ? '-custom' : '')}
                  initial={{opacity: 0, scale: 0.97}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0, scale: 1.02}}
                  transition={{duration: 0.32, ease: [0.16, 1, 0.3, 1]}}
                  src={displaySrc}
                  alt={`${artwork.title} — ${artwork.medium}`}
                  referrerPolicy="no-referrer"
                  className="relative max-h-[42vh] lg:max-h-[78vh] w-auto object-contain rounded-md shadow-[0_0_56px_-14px_rgba(139,92,246,0.4)]"
                />
              </AnimatePresence>
            </div>

            {/* Right Curatorial Plaque */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[42vh] lg:max-h-[90vh] border-t lg:border-t-0 lg:border-l border-[#23232F]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={artwork.id + '-meta'}
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                >
                  <div className="text-xs text-[#C4B5FD] tracking-wide mb-2">
                    {artwork.plateNumber} · {artwork.categoryLabel}
                  </div>

                  <h2
                    id="lightbox-title"
                    className="font-display text-3xl sm:text-4xl font-medium text-[#F4F2F8]"
                  >
                    {artwork.title}
                  </h2>

                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#A8A3B8]">
                    {artwork.story}
                  </p>

                  {/* Museum Accession Definition List */}
                  <dl className="mt-6 border-t border-[#23232F] divide-y divide-[#23232F] text-sm">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#706B82]">Artist</dt>
                      <dd className="text-[#F4F2F8] font-medium">Yash Kalvankar</dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#706B82]">Medium</dt>
                      <dd className="text-[#F4F2F8] text-right">{artwork.medium}</dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#706B82]">Dimensions</dt>
                      <dd className="text-[#F4F2F8] tabular-nums">{artwork.dimensions}</dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#706B82]">Year</dt>
                      <dd className="text-[#F4F2F8] tabular-nums">{artwork.year}</dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>

              {/* Lightbox Actions */}
              <div className="mt-6 pt-6 border-t border-[#23232F] space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileTap={{scale: 0.97}}
                    onClick={() => onInquireAboutPiece(artwork.title)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#7C3AED] hover:bg-[#8B5CF6] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Inquire About This Piece</span>
                  </motion.button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />

                  <motion.button
                    type="button"
                    whileTap={{scale: 0.97}}
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F4F2F8] border border-[#23232F] bg-[#14141C] hover:border-[#8B5CF6]/60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ImagePlus className="w-4 h-4 text-[#C4B5FD]" />
                    <span>Test Your Sketch</span>
                  </motion.button>

                  {hasCustomPreview && (
                    <motion.button
                      type="button"
                      whileTap={{scale: 0.97}}
                      onClick={() => onResetPreview(artwork.id)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#C4B5FD] border border-[#23232F] hover:border-[#8B5CF6]/60 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restore</span>
                    </motion.button>
                  )}
                </div>

                {/* Prev / Next Plate Navigation */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(prevWork)}
                    className="min-h-[40px] inline-flex items-center gap-2 text-xs font-medium text-[#A8A3B8] hover:text-[#F4F2F8] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{prevWork.plateNumber}</span>
                  </button>
                  <span className="text-xs text-[#706B82] tabular-nums">
                    {currentIdx + 1} / {artworks.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(nextWork)}
                    className="min-h-[40px] inline-flex items-center gap-2 text-xs font-medium text-[#A8A3B8] hover:text-[#F4F2F8] transition-colors cursor-pointer"
                  >
                    <span>{nextWork.plateNumber}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
