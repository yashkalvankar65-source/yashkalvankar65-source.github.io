import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';

interface NavbarProps {
  onCommissionClick: () => void;
}

const NAV_ITEMS = [
  {id: 'gallery', label: 'Gallery'},
  {id: 'about', label: 'About'},
  {id: 'journey', label: 'Journey'},
  {id: 'skills', label: 'Skills'},
  {id: 'contact', label: 'Contact'},
];

export default function Navbar({onCommissionClick}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {rootMargin: '-35% 0px -55% 0px', threshold: 0.05},
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060608]/90 backdrop-blur-md border-b border-[#23232F] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F4F2F8] whitespace-nowrap shrink-0 hover:text-[#E9D5FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm"
        >
          ART BY YASH
        </a>

        {/* Zone 2: 5 concise single-line text nav links with gliding active highlight */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A8A3B8]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-sm ${
                  isActive ? 'text-[#F4F2F8]' : 'hover:text-[#F4F2F8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{type: 'spring', stiffness: 360, damping: 32}}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#8B5CF6] via-[#C4B5FD] to-[#8B5CF6] shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Animated Hamburger Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{scale: 1.02}}
            whileTap={{scale: 0.97}}
            transition={{duration: 0.16}}
            onClick={() => {
              setMobileMenuOpen(false);
              onCommissionClick();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#7C3AED] hover:bg-[#8B5CF6] rounded-md transition-all duration-200 shadow-[0_0_24px_-6px_rgba(139,92,246,0.55)] hover:shadow-[0_0_30px_-4px_rgba(168,85,247,0.75)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
          >
            Commission
          </motion.button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex flex-col items-center justify-center gap-1.5 w-11 h-11 rounded-md border border-[#23232F] bg-[#0E0E13] text-[#F4F2F8] hover:border-[#8B5CF6]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <motion.span
              animate={mobileMenuOpen ? {rotate: 45, y: 7} : {rotate: 0, y: 0}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="w-5 h-[1.5px] bg-[#F4F2F8] block origin-center"
            />
            <motion.span
              animate={mobileMenuOpen ? {opacity: 0, scaleX: 0.2} : {opacity: 1, scaleX: 1}}
              transition={{duration: 0.16}}
              className="w-5 h-[1.5px] bg-[#C4B5FD] block"
            />
            <motion.span
              animate={mobileMenuOpen ? {rotate: -45, y: -7} : {rotate: 0, y: 0}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="w-5 h-[1.5px] bg-[#F4F2F8] block origin-center"
            />
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="md:hidden overflow-hidden bg-[#0E0E13]/98 backdrop-blur-xl border-b border-[#23232F]"
          >
            <nav aria-label="Mobile navigation" className="px-5 py-5 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{opacity: 0, x: -12}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -8}}
                  transition={{duration: 0.22, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1]}}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`min-h-[44px] flex items-center justify-between px-3 rounded-md text-base font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-[#F4F2F8] bg-[#14141C] border border-[#8B5CF6]/40'
                      : 'text-[#A8A3B8] hover:text-[#F4F2F8] hover:bg-[#14141C]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <span className="text-xs text-[#C4B5FD]">Active</span>
                  )}
                </motion.a>
              ))}
              <motion.button
                type="button"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0}}
                transition={{duration: 0.24, delay: 0.18}}
                whileTap={{scale: 0.98}}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onCommissionClick();
                }}
                className="mt-3 min-h-[44px] w-full flex items-center justify-center px-5 py-2.5 text-sm font-semibold tracking-wider uppercase text-white bg-[#7C3AED] hover:bg-[#8B5CF6] rounded-md transition-colors cursor-pointer"
              >
                Commission a Piece
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
