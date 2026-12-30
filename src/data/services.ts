export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string;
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
      },
      {
        slug: 'plumbing',
        title: 'Plumbing',
        summary: 'Faucets, fixtures, toilets, and pipe repairs.',
        details:
          'Leak repair, faucet and fixture installation, toilet replacement, and supply and drain work handled with care for the rest of the house.',
      },
      {
        slug: 'electrical',
        title: 'Electrical',
        summary: 'Lighting, outlets, switches, and ceiling fans.',
        details:
          'Light fixture and ceiling fan installation, outlet and switch replacement, and electrical repairs for safer, more useful rooms.',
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
      },
      {
        slug: 'windows-doors',
        title: 'Windows & Doors',
        summary: 'Window and door installation and repairs.',
        details:
          'Installation, replacement, and repair of windows and interior and exterior doors so they fit, seal, and operate properly.',
      },
      {
        slug: 'cabinet-installation-repair',
        title: 'Cabinet Installation & Repair',
        summary: 'New cabinets, replacements, and repairs.',
        details:
          'Cabinet installation and replacement, along with repairs to doors, drawers, hinges, and hardware.',
      },
    ],
  },
];

export const services: Service[] = serviceGroups.flatMap((group) => group.services);
