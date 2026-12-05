import {useState} from 'react';
import {motion} from 'motion/react';
import {SKILL_DISCIPLINES, SkillDiscipline} from '../data/artworks';

export default function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<SkillDiscipline>(SKILL_DISCIPLINES[0]);

  return (
    <section id="skills" className="py-20 md:py-28 border-b border-[#23232F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
          <motion.div
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl"
          >
            <div className="text-xs sm:text-sm font-medium tracking-wide text-[#C4B5FD] mb-3">
              My Skills · Craft &amp; Medium Mastery
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#F4F2F8] [text-wrap:balance]">
              Disciplines of the Hand
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A8A3B8] leading-relaxed">
              Select any discipline below to inspect the specific tools, papers, and studio
              focus behind my work.
            </p>
          </motion.div>

          {/* Active Discipline Focus Bar */}
          <motion.div
            key={activeSkill.id}
            initial={{opacity: 0.5, y: 4}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="lg:max-w-sm w-full p-4 rounded-lg bg-[#0E0E13] border border-[#23232F]"
          >
            <div className="text-xs text-[#C4B5FD]">
              Selected Focus · {activeSkill.index}
            </div>
            <div className="mt-1 font-display text-xl text-[#F4F2F8]">
              {activeSkill.title}
            </div>
            <div className="mt-1 text-xs text-[#A8A3B8]">
              Materials: {activeSkill.tools}
            </div>
          </motion.div>
        </div>

        {/* 6 Curated Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_DISCIPLINES.map((skill, idx) => {
            const isSelected = activeSkill.id === skill.id;
            return (
              <motion.div
                key={skill.id}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <motion.button
                  type="button"
                  whileHover={{y: -3}}
                  whileTap={{scale: 0.985}}
                  transition={{duration: 0.18}}
                  onClick={() => setActiveSkill(skill)}
                  className={`w-full h-full text-left p-6 sm:p-7 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] ${
                    isSelected
                      ? 'bg-[#14141C] border-[#8B5CF6]/70 shadow-[0_0_36px_-10px_rgba(139,92,246,0.4)]'
                      : 'bg-[#0E0E13] border-[#23232F] hover:border-[#8B5CF6]/45'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#706B82]">
                      <span className="tabular-nums text-[#C4B5FD]">
                        Discipline {skill.index}
                      </span>
                      <span>{skill.tools}</span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-medium text-[#F4F2F8]">
                      {skill.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8A3B8]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#23232F] text-xs text-[#A8A3B8]">
                    Focus · <span className="text-[#E9D5FF]">{skill.focusArea}</span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
