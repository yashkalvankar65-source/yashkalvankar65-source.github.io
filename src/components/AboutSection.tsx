import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {INSTAGRAM_URL} from '../data/artworks';

interface AboutSectionProps {
  onNavigateJourney: () => void;
}

export default function AboutSection({onNavigateJourney}: AboutSectionProps) {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-[#23232F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Section Title & Curatorial Quote */}
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="text-xs sm:text-sm font-medium tracking-wide text-[#C4B5FD] mb-3">
              About Me · The Artist Behind the Line
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F4F2F8] [text-wrap:balance]">
              Crafting Silence with Graphite &amp; Shadow
            </h2>

            <blockquote className="mt-10 py-6 border-y border-[#23232F]">
              <p className="font-display italic text-2xl sm:text-[1.75rem] leading-snug text-[#E9D5FF]">
                &ldquo;A drawing is never just pigment on paper—it is patience made visible,
                one careful stroke at a time.&rdquo;
              </p>
              <footer className="mt-3 text-xs tracking-wide text-[#706B82]">
                Yash Kalvankar · Studio Monograph Note
              </footer>
            </blockquote>
          </motion.div>

          {/* Right Column: Editorial Reading Prose */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 space-y-6 max-w-2xl"
          >
            <p className="text-[15px] sm:text-base leading-[1.8] text-[#D7D2E4] first-letter:font-display first-letter:text-5xl first-letter:font-medium first-letter:text-[#C4B5FD] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              My name is Yash, and drawing has always been my quietest and most honest language.
              Before a piece ever reaches a finished frame, it begins as an unhurried dialogue
              between hand, paper grain, and light. Whether sketching the weathered expression
              of a stranger or the vaulted stillness of forgotten stone, I look for the emotion
              resting beneath the surface.
            </p>

            <p className="text-[15px] sm:text-base leading-[1.8] text-[#A8A3B8]">
              Over the years, my practice evolved into a disciplined study of monochrome tonal
              depth paired with restrained violet and plum ink washes. Working on dark charcoal
              grounds and heavy archival cotton allows highlights to emerge organically—turning
              negative space into atmosphere rather than emptiness.
            </p>

            {/* Studio Particulars List */}
            <dl className="pt-6 border-t border-[#23232F] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <dt className="text-xs text-[#706B82]">Artist Name</dt>
                <dd className="mt-1 font-medium text-[#F4F2F8]">Yash Kalvankar</dd>
              </div>
              <div>
                <dt className="text-xs text-[#706B82]">Primary Practice</dt>
                <dd className="mt-1 font-medium text-[#F4F2F8]">
                  Charcoal, Graphite &amp; Ink
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#706B82]">Studio Availability</dt>
                <dd className="mt-1 font-medium text-[#C4B5FD]">
                  Commissions &amp; Collaborations
                </dd>
              </div>
            </dl>

            <div className="pt-4 flex flex-wrap items-center gap-5">
              <motion.button
                type="button"
                whileHover={{scale: 1.02}}
                whileTap={{scale: 0.98}}
                transition={{duration: 0.16}}
                onClick={onNavigateJourney}
                className="min-h-[44px] inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#F4F2F8] border border-[#23232F] bg-[#0E0E13] hover:border-[#8B5CF6]/70 rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Read My Creative Journey
              </motion.button>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#C4B5FD] hover:text-[#F4F2F8] transition-colors whitespace-nowrap"
              >
                <span>Follow Studio Updates on Instagram</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
