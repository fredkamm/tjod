import type { ImageMetadata } from 'astro';
import logoSrc from '../assets/brand/handyman_logo.png';
import heroMain from '../assets/images/kitchen/cleaned-up/kitchen-hardwood-floor.png';
import heroInset from '../assets/images/decks/cleaned-up/backyard-deck.png';
import barCabinets from '../assets/images/kitchen/cleaned-up/bar-cabinets-tile.png';
import vanity from '../assets/images/bathroom/cleaned-up/double-vanity.png';
import shower from '../assets/images/bathroom/cleaned-up/glass-shower-tile.png';
import frontDoor from '../assets/images/windows/cleaned-up/front-door-installation.png';
import { site } from './site';

export type SiteImage = {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position used to control the crop. */
  position?: string;
};

export type WorkImage = SiteImage & {
  title: string;
  caption: string;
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
      position: '50% 50%',
    },
    {
      src: vanity,
      alt: 'Bathroom vanity with fixtures and lighting',
      title: 'Vanity & Fixture Installation',
      caption: 'Plumbing & Lighting',
      position: '50% 62%',
    },
    {
      src: shower,
      alt: 'Tiled shower with fixtures',
      title: 'Shower Tile & Fixtures',
      caption: 'Flooring & Tile',
      position: '50% 60%',
    },
  ],
  about: {
    src: frontDoor,
    alt: 'Wood front door with an oval glass panel and stone surround',
    position: '50% 50%',
  },
};
