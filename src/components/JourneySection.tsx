import {motion} from 'motion/react';
import {JOURNEY_CHAPTERS} from '../data/artworks';

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="py-20 md:py-28 bg-[#0A0A0E] border-b border-[#23232F]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-2xl mb-14"
        >
          <div className="text-xs sm:text-sm font-medium tracking-wide text-[#C4B5FD] mb-3">
            My Creative Journey · 2019 — Present
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F4F2F8] [text-wrap:balance]">
            Chapters of Practice &amp; Discovery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8A3B8] leading-relaxed">
            Every skill on paper was earned slowly—through hundreds of unfinished sketchbooks,
            smudged fingers, and patient observation.
          </p>
        </motion.div>

        {/* Clean Editorial Chapter Grid (No thick left accent borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {JOURNEY_CHAPTERS.map((chapter, idx) => (
            <motion.article
              key={chapter.number}
              initial={{opacity: 0, y: 24}}
              whileInView={{opacity: 1, y: 0}}
              whileHover={{y: -3}}
              viewport={{once: true, amount: 0.15}}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group p-6 sm:p-8 rounded-xl bg-[#0E0E13] border border-[#23232F] hover:border-[#8B5CF6]/55 hover:shadow-[0_0_40px_-12px_rgba(139,92,246,0.34)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#23232F]">
                  <span className="font-display text-2xl text-[#C4B5FD] tabular-nums">
                    Chapter {chapter.number}
                  </span>
                  <span className="text-xs text-[#706B82] tabular-nums">
                    {chapter.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl sm:text-3xl font-medium text-[#F4F2F8] group-hover:text-[#E9D5FF] transition-colors">
                  {chapter.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A8A3B8]">
                  {chapter.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#23232F]/80 text-xs text-[#C4B5FD]">
                Milestone · {chapter.milestone}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
