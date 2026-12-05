/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {MotionConfig} from 'motion/react';
import {ARTWORKS, ArtworkItem} from './data/artworks';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import JourneySection from './components/JourneySection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import ArtworkLightbox from './components/ArtworkLightbox';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

export default function App() {
  const [selectedArtwork, setSelectedArtwork] = useState<ArtworkItem | null>(null);
  const [customPreviews, setCustomPreviews] = useState<Record<string, string>>({});
  const [prefilledSubject, setPrefilledSubject] = useState<string | null>(null);

  const featuredWorks = ARTWORKS.filter((item) => item.isMainFeature);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleCommissionClick = () => {
    setPrefilledSubject('Custom Commission Inquiry');
    scrollToSection('contact');
  };

  const handleInquireAboutPiece = (artworkTitle: string) => {
    setSelectedArtwork(null);
    setPrefilledSubject(artworkTitle);
    setTimeout(() => scrollToSection('contact'), 120);
  };

  const handleUploadPreview = (artworkId: string, dataUrl: string) => {
    setCustomPreviews((prev) => ({...prev, [artworkId]: dataUrl}));
  };

  const handleResetPreview = (artworkId: string) => {
    setCustomPreviews((prev) => {
      const next = {...prev};
      delete next[artworkId];
      return next;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060608] text-[#F4F2F8] flex flex-col">
        <ScrollProgress />
        <Navbar onCommissionClick={handleCommissionClick} />

        <main className="flex-1">
          <HeroSection
            featuredWorks={featuredWorks}
            onExploreGallery={() => scrollToSection('gallery')}
            onSelectArtwork={(work) => setSelectedArtwork(work)}
          />

          <GallerySection
            artworks={ARTWORKS}
            customPreviews={customPreviews}
            onSelectArtwork={(work) => setSelectedArtwork(work)}
          />

          <AboutSection onNavigateJourney={() => scrollToSection('journey')} />

          <JourneySection />

          <SkillsSection />

          <ContactSection prefilledSubject={prefilledSubject} />
        </main>

        <Footer />

        <ArtworkLightbox
          artwork={selectedArtwork}
          artworks={ARTWORKS}
          customPreviews={customPreviews}
          onClose={() => setSelectedArtwork(null)}
          onNavigate={(work) => setSelectedArtwork(work)}
          onUploadPreview={handleUploadPreview}
          onResetPreview={handleResetPreview}
          onInquireAboutPiece={handleInquireAboutPiece}
        />
      </div>
    </MotionConfig>
  );
}
