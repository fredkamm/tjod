import type { ImageMetadata } from 'astro';
import barCabinets from '../assets/images/kitchen/cleaned-up/bar-cabinets-tile.png';
import glassShower from '../assets/images/bathroom/cleaned-up/glass-shower-tile.png';
import kitchenOven from '../assets/images/kitchen/cleaned-up/kitchen-oven.png';
import brightKitchen from '../assets/images/kitchen/cleaned-up/bright-kitchen.png';
import doubleVanity from '../assets/images/bathroom/cleaned-up/double-vanity.png';
import bathroomSink from '../assets/images/bathroom/cleaned-up/bathroom-sink.png';
import ovalTub from '../assets/images/bathroom/cleaned-up/oval-tub.png';
import ceilingFan from '../assets/images/walls/cleaned-up/ceiling-fan-carpet.png';
import kitchenFloor from '../assets/images/kitchen/cleaned-up/kitchen-hardwood-floor.png';
import emptyRoomFloor from '../assets/images/flooring/cleaned-up/wood-flooring-empty-room.png';
import woodFloorToStone from '../assets/images/flooring/cleaned-up/wood-floor-to-stone.png';
import darkFloor from '../assets/images/flooring/cleaned-up/dark-floor.png';
import frontDoor from '../assets/images/windows/cleaned-up/front-door-installation.png';
import slidingDoor from '../assets/images/windows/cleaned-up/sliding-glass-door.png';
import blackTrimDoors from '../assets/images/walls/cleaned-up/black-trim-doors.png';
import stoneWindow from '../assets/images/windows/cleaned-up/window-stone-siding.png';
import backyardDeck from '../assets/images/decks/cleaned-up/backyard-deck.png';
import warmWoodDeck from '../assets/images/decks/cleaned-up/warm-wood-deck.png';
import deckStaircase from '../assets/images/decks/cleaned-up/deck-staircase.png';
import darkWoodStairs from '../assets/images/decks/cleaned-up/dark-wood-stairs.png';
import { site } from './site';

export type GalleryImage = {
  src: ImageMetadata;
  alt: string;
  caption: string;
};

export type GalleryCategory = {
  id: string;
  title: string;
  description: string;
  /** The first image is shown large. */
  images: GalleryImage[];
};

export const galleryPage = {
  title: 'Our Work',
  description: `Project photos from ${site.brandName} in ${site.serviceArea}.`,
  header: {
    label: 'Our Work',
    title: "Work We're Proud Of",
    text: `Handyman repairs, replacements, and installations, including work inside kitchens and bathrooms, across ${site.serviceArea}.`,
  },
  callPanel: {
    title: 'Have a Project Like These?',
    text: 'Call Tom and tell him what you need done.',
  },
};

export const galleryCategories: GalleryCategory[] = [
  {
    id: 'windows-doors',
    title: 'Windows & Doors',
    description: 'Window and door installation, replacement, and repairs.',
    images: [
      {
        src: frontDoor,
        alt: 'Installed front door',
        caption: 'Entry door',
      },
      {
        src: slidingDoor,
        alt: 'Sliding glass door',
        caption: 'Sliding door',
      },
      {
        src: blackTrimDoors,
        alt: 'White interior doors with black trim',
        caption: 'Door and trim',
      },
      {
        src: stoneWindow,
        alt: 'White window set in stone siding',
        caption: 'Window installation',
      },
    ],
  },
  {
    id: 'flooring',
    title: 'Flooring',
    description: 'New hardwood floors and repairs to existing wood flooring.',
    images: [
      {
        src: emptyRoomFloor,
        alt: 'Hardwood floor in an empty living room',
        caption: 'Floor installation',
      },
      {
        src: kitchenFloor,
        alt: 'Hardwood floor in a kitchen',
        caption: 'Kitchen floor installation',
      },
      {
        src: woodFloorToStone,
        alt: 'Wood-look floor meeting a stone wall',
        caption: 'Floor transition',
      },
      {
        src: darkFloor,
        alt: 'Stairs with dark vinyl plank flooring',
        caption: 'Vinyl flooring',
      },
    ],
  },
  {
    id: 'decks-stairs',
    title: 'Decks & Stairs',
    description: 'Deck and stair work, inside and outside the home.',
    images: [
      {
        src: backyardDeck,
        alt: 'Backyard wood deck with white railings',
        caption: 'Deck construction',
      },
      {
        src: warmWoodDeck,
        alt: 'Wood deck with sliding glass doors',
        caption: 'Deck boards',
      },
      {
        src: deckStaircase,
        alt: 'Wooden deck stairs with railings',
        caption: 'Deck stairs',
      },
      {
        src: darkWoodStairs,
        alt: 'Hardwood stairs with white risers',
        caption: 'Stair work',
      },
    ],
  },
  {
    id: 'cabinets-tile',
    title: 'Cabinets & Tile',
    description: 'Cabinet installation and tile work for showers, walls, and backsplashes.',
    images: [
      {
        src: barCabinets,
        alt: 'Built-in bar cabinets with a tile backsplash',
        caption: 'Cabinet installation',
      },
      {
        src: glassShower,
        alt: 'Tiled shower with glass door and fixtures',
        caption: 'Shower tile',
      },
      {
        src: kitchenOven,
        alt: 'Kitchen cabinets, range, and tile backsplash',
        caption: 'Tile backsplash',
      },
      {
        src: brightKitchen,
        alt: 'White kitchen cabinets with tile backsplash',
        caption: 'Kitchen cabinets',
      },
    ],
  },
  {
    id: 'plumbing-electrical',
    title: 'Plumbing & Electrical',
    description: 'Vanities, sinks, faucets, and light fixtures, installed and working right.',
    images: [
      {
        src: doubleVanity,
        alt: 'Double bathroom vanity with faucets',
        caption: 'Vanity installation',
      },
      {
        src: bathroomSink,
        alt: 'Bathroom vanity and sink',
        caption: 'Sink and faucet',
      },
      {
        src: ovalTub,
        alt: 'Freestanding oval tub with a tall faucet',
        caption: 'Tub installation',
      },
      {
        src: ceilingFan,
        alt: 'Ceiling fan and recessed lighting',
        caption: 'Fan and lighting',
      },
    ],
  },
];
