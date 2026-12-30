import type { ImageMetadata } from 'astro';
import logoSrc from '../assets/brand/handyman_logo.png';
import heroMain from '../assets/images/carousel/kitchen_6.webp';
import heroInset from '../assets/images/decks/deck_4.webp';
import frontDoor from '../assets/images/windows/doors_2.webp';
import vanity from '../assets/images/bathroom/IMG_2019.webp';
import shower from '../assets/images/carousel/bathroom.webp';
import aboutPhoto from '../assets/images/carousel/kitchen_1.webp';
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
    alt: 'Kitchen interior',
    position: '50% 50%',
  },
  heroInset: {
    src: heroInset,
    alt: 'Outdoor deck',
  },
  work: [
    {
      src: frontDoor,
      alt: 'Newly installed front door',
      title: 'Front Door Installation',
      caption: 'Windows & Doors',
      position: '50% 65%',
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
    src: aboutPhoto,
    alt: 'Kitchen with work completed by Tom',
    position: '50% 50%',
  },
};
