export type ArtworkCategory = 'portraiture' | 'architecture' | 'atmosphere';

export interface ArtworkItem {
  id: string;
  plateNumber: string;
  title: string;
  category: ArtworkCategory;
  categoryLabel: string;
  medium: string;
  dimensions: string;
  year: string;
  imageSrc: string;
  fallbackGradient: string;
  story: string;
  isMainFeature: boolean;
  mutedRestingOpacity: boolean;
  floatVariant: 'none' | 'slow' | 'delayed' | 'mid';
  aspectClass: string;
}

export interface JourneyChapter {
  number: string;
  period: string;
  title: string;
  description: string;
  milestone: string;
}

export interface SkillDiscipline {
  id: string;
  index: string;
  title: string;
  tools: string;
  description: string;
  focusArea: string;
}

/**
 * ARTWORK CATALOG — Exactly 6 Exhibition Plates
 *
 * To replace any placeholder artwork with your own sketch:
 * 1. Place your image inside `/public/sketches/` or `/src/assets/images/`
 * 2. Update the `imageSrc` path below for the corresponding plate.
 */
export const ARTWORKS: ArtworkItem[] = [
  {
    id: 'echoes-in-graphite',
    plateNumber: 'Plate 01',
    title: 'Echoes in Graphite',
    category: 'portraiture',
    categoryLabel: 'Portraiture & Figure',
    medium: 'Compressed Charcoal, 8B Graphite & Plum Wash',
    dimensions: '42 × 56 cm',
    year: '2026',
    imageSrc: '/src/assets/images/artwork_echoes_graphite_1796481308591.jpg',
    fallbackGradient: 'from-[#171222] via-[#100E16] to-[#060608]',
    story:
      'Built through layered directional hatching and raw compressed charcoal, this portrait explores quiet resilience—how unspoken memories settle into posture, weathered lines, and shadow.',
    isMainFeature: true,
    mutedRestingOpacity: false,
    floatVariant: 'none',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'nocturne-cathedral',
    plateNumber: 'Plate 02',
    title: 'Nocturne Cathedral',
    category: 'architecture',
    categoryLabel: 'Architecture & Form',
    medium: 'Archival Fine-Liner, Charcoal Dust & Violet Ink',
    dimensions: '60 × 45 cm',
    year: '2026',
    imageSrc: '/src/assets/images/artwork_nocturne_cathedral_1796481308630.jpg',
    fallbackGradient: 'from-[#1C142B] via-[#110F18] to-[#060608]',
    story:
      'An architectural study of vaulted stone arches dissolving into midnight mist. Thousands of stippled ink marks carve depth out of darkness, letting faint amethyst light drift across worn limestone.',
    isMainFeature: true,
    mutedRestingOpacity: false,
    floatVariant: 'none',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'hands-in-repose',
    plateNumber: 'Plate 03',
    title: 'Study of Hands in Repose',
    category: 'portraiture',
    categoryLabel: 'Portraiture & Figure',
    medium: '2B–6B Graphite & Lavender Chalk on Slate Paper',
    dimensions: '30 × 30 cm',
    year: '2025',
    imageSrc: '/src/assets/images/artwork_hands_study_1796481308626.jpg',
    fallbackGradient: 'from-[#161521] via-[#0E0E13] to-[#060608]',
    story:
      'Hands carry emotion before a face ever speaks. This anatomical study balances crisp tendon contour lines with soft smudged transitions and a quiet whisper of dusty violet chalk.',
    isMainFeature: false,
    mutedRestingOpacity: true,
    floatVariant: 'slow',
    aspectClass: 'aspect-square',
  },
  {
    id: 'botanical-nocturne',
    plateNumber: 'Plate 04',
    title: 'Botanical Nocturne IV',
    category: 'atmosphere',
    categoryLabel: 'Nature & Atmosphere',
    medium: 'Dry-Brush Ink & Plum Pigment on Obsidian Cotton',
    dimensions: '28 × 38 cm',
    year: '2025',
    imageSrc: '/src/assets/images/artwork_botanical_nocturne_1796481309594.jpg',
    fallbackGradient: 'from-[#191224] via-[#0D0C12] to-[#060608]',
    story:
      'Drawn from a dried winter iris kept in the studio, every brittle vein was traced in single-pass ink before brushing deep plum undertones into the curled petals.',
    isMainFeature: false,
    mutedRestingOpacity: true,
    floatVariant: 'none',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'the-quiet-drift',
    plateNumber: 'Plate 05',
    title: 'The Quiet Drift',
    category: 'atmosphere',
    categoryLabel: 'Nature & Atmosphere',
    medium: 'Willow Charcoal & Indigo Pastel on Cotton Paper',
    dimensions: '40 × 30 cm',
    year: '2025',
    imageSrc: '/src/assets/images/artwork_quiet_drift_1796481308915.jpg',
    fallbackGradient: 'from-[#151526] via-[#0D0D14] to-[#060608]',
    story:
      'An atmospheric meditation on midnight tides and diffused horizon light. Soft willow charcoal layers are lifted with kneaded erasers to reveal silver reflections across dark water.',
    isMainFeature: false,
    mutedRestingOpacity: true,
    floatVariant: 'delayed',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'sculptural-fragment',
    plateNumber: 'Plate 06',
    title: 'Mask of Solitude',
    category: 'architecture',
    categoryLabel: 'Architecture & Form',
    medium: 'Graphite, Technical Pen & Violet Ink Wash',
    dimensions: '35 × 35 cm',
    year: '2026',
    imageSrc: '/src/assets/images/artwork_sculptural_fragment_1796481310290.jpg',
    fallbackGradient: 'from-[#1A1328] via-[#0E0E13] to-[#060608]',
    story:
      'Where classical marble stillness meets fractured geometry. Precision drafting lines pull away from traditional tonal shading to symbolize memory reshaping form.',
    isMainFeature: false,
    mutedRestingOpacity: true,
    floatVariant: 'mid',
    aspectClass: 'aspect-square',
  },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    number: '01',
    period: '2019 — 2020',
    title: 'First Lines in Raw Graphite',
    description:
      'Started with pocket sketchbooks and a single 2B pencil, capturing quiet faces, street corners, and fleeting gestures from observation.',
    milestone: '200+ observational sketchbook studies',
  },
  {
    number: '02',
    period: '2021 — 2022',
    title: 'Discipline of Light & Chiaroscuro',
    description:
      'Moved into heavy charcoal and toned papers, studying how deep shadows sculpt volume and give emotional weight to minimal subjects.',
    milestone: 'Mastered tonal values & charcoal portraiture',
  },
  {
    number: '03',
    period: '2023 — 2024',
    title: 'Architectural Ink & Anatomical Form',
    description:
      'Expanded into fine-liner stippling, perspective architecture, and classical sculptural studies—bridging technical rigor with expressive linework.',
    milestone: 'First curated private commission series',
  },
  {
    number: '04',
    period: '2025 — Present',
    title: 'The Violet Nocturne Exhibition',
    description:
      'Defining the signature ART BY YASH visual language: obsidian grounds, tactile charcoal textures, and restrained violet-plum pigment accents.',
    milestone: 'Digital exhibition & bespoke studio practice',
  },
];

export const SKILL_DISCIPLINES: SkillDiscipline[] = [
  {
    id: 'charcoal-portraiture',
    index: '01',
    title: 'Charcoal & Graphite Portraiture',
    tools: 'Staedtler 2H–8B · Willow Charcoal',
    description:
      'Expressive tonal portraiture capturing subtle emotion, skin texture, and natural gaze through layered hatching and controlled highlights.',
    focusArea: 'Human expression & psychological depth',
  },
  {
    id: 'architectural-chiaroscuro',
    index: '02',
    title: 'Architectural Chiaroscuro',
    tools: 'Archival Ink · Perspective Grids',
    description:
      'Monumental arches, shadowed colonnades, and atmospheric interiors rendered with patient stippling and dramatic directional contrast.',
    focusArea: 'Spatial depth & light geometry',
  },
  {
    id: 'fine-liner-stippling',
    index: '03',
    title: 'Fine-Liner Ink & Stippling',
    tools: 'Micron 005–08 · Dry Brush',
    description:
      'Precision ink linework and organic botanical contours where deliberate negative space carries as much presence as the ink itself.',
    focusArea: 'Botanical studies & intricate detail',
  },
  {
    id: 'anatomy-gesture',
    index: '04',
    title: 'Anatomical & Gesture Studies',
    tools: 'Toned Paper · Chalk Highlights',
    description:
      'Focused studies of hands, drapery, and sculptural posture that preserve kinetic energy without sacrificing structural accuracy.',
    focusArea: 'Proportion & natural movement',
  },
  {
    id: 'tonal-composition',
    index: '05',
    title: 'Atmospheric Tonal Composition',
    tools: 'Kneaded Eraser · Blending Stumps',
    description:
      'Building misty seascapes and nocturnal moods by subtracting light from velvet-dark charcoal grounds.',
    focusArea: 'Mood & atmospheric restraint',
  },
  {
    id: 'violet-mixed-media',
    index: '06',
    title: 'Mixed-Media Pigment Wash',
    tools: 'Plum Ink · Soft Pastel Accent',
    description:
      'Subtle violet and amethyst washes layered beneath monochrome sketches to evoke quiet nocturnal luxury.',
    focusArea: 'Signature exhibition palette',
  },
];

export const INSTAGRAM_URL = 'https://www.instagram.com/yash_kalvankar/';
export const ARTIST_EMAIL = 'yashkalvankar65@gmail.com';
