import type { ImageMetadata } from 'astro';
import logoSrc from '../assets/brand/handyman_logo.png';
import heroMain from '../assets/images/kitchen/cleaned-up/kitchen-hardwood-floor.png';
import heroInset from '../assets/images/decks/cleaned-up/backyard-deck.png';
import barCabinets from '../assets/images/kitchen/cleaned-up/bar-cabinets-tile.png';
import frontDoor from '../assets/images/windows/cleaned-up/front-door-installation.png';
// Services page header photo
import servicesHeader from '../assets/images/windows/cleaned-up/window-stone-siding.png';
// Our Work page header photo
import galleryHeader from '../assets/images/decks/cleaned-up/full-house-view.png';
import tvMounted from '../assets/images/walls/cleaned-up/tv-mounted.png';
import bathroomSink from '../assets/images/bathroom/cleaned-up/bathroom-sink.png';
import ceilingFan from '../assets/images/walls/cleaned-up/ceiling-fan-carpet.png';
import flooring from '../assets/images/flooring/cleaned-up/wood-flooring-empty-room.png';
import slidingDoor from '../assets/images/windows/cleaned-up/sliding-glass-door.png';
import { site } from './site';

export type SiteImage = {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position used to control the crop. */
  position?: string;
};

export type HeaderImage = SiteImage & {
  /** CSS object-position used on phones. */
  mobilePosition?: string;
};

export type WorkImage = SiteImage & {
  title: string;
  caption: string;
  href: string;
};

export const logo: SiteImage = {
  src: logoSrc,
  alt: site.brandName,
};

export const homeImages: {
  heroMain: SiteImage;
  heroInset: SiteImage;
  work: WorkImage[];
  about: SiteImage;
} = {
  heroMain: {
    src: heroMain,
    alt: 'Hardwood floor, white cabinets, and island lighting',
    position: '50% 50%',
  },
  heroInset: {
    src: heroInset,
    alt: 'Backyard wood deck with white railings',
  },
  work: [
    {
      src: barCabinets,
      alt: 'Built-in bar cabinets with herringbone tile and a small sink',
      title: 'Cabinet & Tile Installation',
      caption: 'Cabinets & Tile',
      href: '/gallery/#cabinets-tile',
      position: '50% 50%',
    },
    {
      src: ceilingFan,
      alt: 'Ceiling fan and recessed lighting',
      title: 'Ceiling Fan Installation',
      caption: 'Plumbing & Lighting',
      href: '/gallery/#plumbing-electrical',
    },
    {
      src: flooring,
      alt: 'Glossy wood flooring in an empty room',
      title: 'Flooring Installation & Repair',
      caption: 'Flooring & Tile',
      href: '/gallery/#flooring',
      position: '50% 50%',
    },
  ],
  about: {
    src: frontDoor,
    alt: 'Wood front door with an oval glass panel and stone surround',
    position: '50% 50%',
  },
};

export const galleryImages: {
  header: HeaderImage;
} = {
  header: {
    src: galleryHeader,
    alt: 'Raised deck with stairs on a two-story house',
    position: '50% 55%',
    mobilePosition: '50% 50%',
  },
};

export const servicesImages: {
  header: HeaderImage;
  /** Keyed by service slug. */
  bySlug: Record<string, SiteImage>;
} = {
  header: {
    src: servicesHeader,
    alt: 'White window set in stone siding',
    position: '50% 58%',
    mobilePosition: '50% 65%',
  },
  bySlug: {
    'home-repairs-maintenance': {
      src: tvMounted,
      alt: 'TV mounted on a wood accent wall',
      position: '50% 55%',
    },
    plumbing: {
      src: bathroomSink,
      alt: 'Bathroom sink with a tall faucet on a granite vanity',
      position: '50% 25%',
    },
    electrical: {
      src: ceilingFan,
      alt: 'Ceiling fan and recessed lighting',
      position: '50% 30%',
    },
    'flooring-tile': {
      src: flooring,
      alt: 'Glossy wood flooring in an empty room',
      position: '50% 50%',
    },
    'windows-doors': {
      src: slidingDoor,
      alt: 'Sliding glass door',
      position: '50% 65%',
    },
    'cabinet-installation-repair': {
      src: barCabinets,
      alt: 'Built-in bar cabinets with tile backsplash',
      position: '50% 100%',
    },
  },
};
