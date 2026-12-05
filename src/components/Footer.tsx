import {ArrowUpRight} from 'lucide-react';
import {INSTAGRAM_URL} from '../data/artworks';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <footer className="bg-[#060608] border-t border-[#23232F] py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="font-display text-xl tracking-[0.14em] text-[#F4F2F8] hover:text-[#C4B5FD] transition-colors"
          >
            ART BY YASH
          </a>
          <p className="text-xs text-[#706B82] mt-1">
            Every Sketch Tells a Story · © {new Date().getFullYear()} Yash Kalvankar
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#A8A3B8]">
          {['gallery', 'about', 'journey', 'skills', 'contact'].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
              }}
              className="capitalize hover:text-[#F4F2F8] transition-colors whitespace-nowrap"
            >
              {id}
            </a>
          ))}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#C4B5FD] hover:text-[#F4F2F8] transition-colors whitespace-nowrap"
          >
            <span>Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
