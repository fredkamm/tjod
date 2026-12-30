import type { ImageMetadata } from 'astro';
import logoSrc from '../assets/brand/handyman_logo.png';
import heroMain from '../assets/images/flooring/flooring_1.webp';
import heroInset from '../assets/images/decks/deck_4.webp';
import frontDoor from '../assets/images/windows/doors_2.webp';
import tileFlooring from '../assets/images/flooring/flooring_5.webp';
import accentWall from '../assets/images/walls/wall_2.webp';
import aboutPhoto from '../assets/images/decks/stairs_1.webp';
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
    alt: 'Flooring project',
  },
  heroInset: {
    src: heroInset,
    alt: 'Deck project',
  },
  work: [
    {
      src: frontDoor,
      alt: 'Front door and entry project',
      title: 'Front Door & Entry',
      caption: 'Windows & Doors',
    },
    {
      src: tileFlooring,
      alt: 'Tile flooring project',
      title: 'Tile Flooring',
      caption: 'Flooring & Tile',
    },
    {
      src: accentWall,
      alt: 'Wood accent wall project',
      title: 'Wood Accent Wall',
      caption: 'Carpentry',
      position: 'center top',
    },
  ],
  about: {
    src: aboutPhoto,
    alt: 'Stair work by Tom',
  },
};
