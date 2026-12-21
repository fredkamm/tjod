export type Service = {
  slug: string;
  title: string;
  summary: string;
  details: string;
};

export const services: Service[] = [
  {
    slug: 'kitchens',
    title: 'Kitchens',
    summary:
      'Kitchen remodeling, cabinet work, fixture updates, and finish carpentry that make the room work the way you live.',
    details:
      'From cabinet installation and countertop coordination to lighting, flooring transitions, and the finishing details that pull a kitchen together.',
  },
  {
    slug: 'bathrooms',
    title: 'Bathrooms',
    summary:
      'Bathroom remodels, fixture replacements, tile work, and moisture-conscious updates built for daily use.',
    details:
      'Vanities, tubs, showers, toilets, ventilation, and the carpentry and finish work that make a bathroom feel complete.',
  },
  {
    slug: 'basements',
    title: 'Basements',
    summary:
      'Basement finishing, framing, drywall, flooring, and the practical upgrades that turn unused space into usable rooms.',
    details:
      'Layout changes, insulation, trim, doors, and the repair work that prepares a basement for everyday living.',
  },
  {
    slug: 'plumbing',
    title: 'Plumbing',
    summary:
      'Fixture installation, leak repair, supply and drain work, and the plumbing updates that keep a home running.',
    details:
      'Faucets, toilets, valves, disposals, and related repairs handled with care for the rest of the house.',
  },
  {
    slug: 'electrical',
    title: 'Electrical',
    summary:
      'Lighting, outlets, switches, ceiling fans, and electrical fixture work for safer, more useful rooms.',
    details:
      'Device replacements, fixture installs, and the electrical updates that support remodels and everyday repairs.',
  },
  {
    slug: 'carpentry-trim',
    title: 'Carpentry & Trim',
    summary:
      'Custom carpentry, doors, trim, molding, shelving, and the woodwork that gives a home its finished character.',
    details:
      'Interior trim, built-ins, stair and railing repairs, and precise carpentry for remodels and restoration.',
  },
  {
    slug: 'home-repairs-maintenance',
    title: 'Home Repairs & Maintenance',
    summary:
      'Reliable repair and maintenance across the house, from sticking doors and damaged trim to the work that keeps a home in good order.',
    details:
      'Seasonal upkeep, punch-list repairs, and the skilled attention that protects the rest of your investment.',
  },
];
