import { site } from './site';

export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string;
  jobs: string[];
};

export type ServiceGroup = {
  title: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Home Repair & Trades',
    services: [
      {
        slug: 'home-repairs-maintenance',
        title: 'Home Repairs & Maintenance',
        summary: 'Drywall, trim, carpentry, and painting.',
        details:
          'Drywall repair, trim and finish carpentry, interior and exterior painting, and the ongoing maintenance that keeps a home in excellent condition.',
        jobs: ['Drywall repair', 'Trim and molding', 'Carpentry repairs', 'Painting'],
      },
      {
        slug: 'plumbing',
        title: 'Plumbing',
        summary: 'Faucets, fixtures, toilets, and pipe repairs.',
        details:
          'Leak repair, faucet and fixture installation, toilet replacement, and supply and drain work handled with care for the rest of the house.',
        jobs: ['Leaky faucets', 'Toilet replacement', 'Sinks and fixtures', 'Pipe repairs'],
      },
      {
        slug: 'electrical',
        title: 'Electrical',
        summary: 'Lighting, outlets, switches, and ceiling fans.',
        details:
          'Light fixture and ceiling fan installation, outlet and switch replacement, and electrical repairs for safer, more useful rooms.',
        jobs: ['Light fixtures', 'Ceiling fans', 'Outlets', 'Switches'],
      },
    ],
  },
  {
    title: 'Around the House',
    services: [
      {
        slug: 'flooring-tile',
        title: 'Flooring & Tile',
        summary: 'Floor installation, tile work, and repairs.',
        details:
          'New flooring and tile installation, replacement of worn surfaces, and repairs that restore a clean, durable finish.',
        jobs: ['Hardwood floors', 'Tile floors', 'Tile walls and backsplashes', 'Floor repairs'],
      },
      {
        slug: 'windows-doors',
        title: 'Windows & Doors',
        summary: 'Window and door installation and repairs.',
        details:
          'Installation, replacement, and repair of windows and interior and exterior doors so they fit, seal, and operate properly.',
        jobs: ['Entry doors', 'Interior doors', 'Sliding glass doors', 'Window replacement'],
      },
      {
        slug: 'cabinet-installation-repair',
        title: 'Cabinet Installation & Repair',
        summary: 'New cabinets, replacements, and repairs.',
        details:
          'Cabinet installation and replacement, along with repairs to doors, drawers, hinges, and hardware.',
        jobs: ['New cabinets', 'Doors and drawers', 'Hinges', 'Handles and hardware'],
      },
    ],
  },
];

export type ServiceRowData = {
  service: Service;
  index: number;
  /** Present only on the first row of each group. */
  group?: { title: string; count: string };
};

const pad = (n: number) => String(n).padStart(2, '0');

export const serviceRows: ServiceRowData[] = serviceGroups
  .flatMap((group, g) =>
    group.services.map((service, i) => ({
      service,
      group:
        i === 0
          ? { title: group.title, count: `${pad(g + 1)} / ${pad(serviceGroups.length)}` }
          : undefined,
    })),
  )
  .map((row, index) => ({ ...row, index }));

export const servicesPage = {
  title: 'Services',
  description: `${site.brandName} services: ${serviceRows.map((row) => row.service.title).join(', ')}.`,
  header: {
    label: 'Services',
    title: 'What Can Tom Help With?',
    text: `Repairs, replacements, and installations for homes across ${site.serviceArea}.`,
  },
  jobsLabel: 'Common jobs',
  callLabel: 'Call about this',
  callPanel: {
    title: 'Not Sure If Tom Does It? Just Ask.',
    text: "Call Tom and tell him what's going on. He'll let you know how he can help.",
  },
};
