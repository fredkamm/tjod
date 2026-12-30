export const site = {
  brandName: "Thomas J. O'Donnell Handyman Services",
  legalName: 'TJOD Home Improvement LLC',
  tagline: 'From A to Z in home repair.',
  established: 2000,
  domain: 'https://tjodhandyman.com',
  email: 'tjodhomeimprovement@gmail.com',
  phone: '(610) 348-4448',
  phoneHref: 'tel:+16103484448',
  serviceArea: 'Bucks County & Montgomery County, PA',
  serviceAreas: ['Bucks County, PA', 'Montgomery County, PA'],
} as const;

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services' },
  { href: '/gallery/', label: 'Our Work' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const brand = {
  colors: {
    primaryGreen: '#00A651',
    deepForest: '#0B3B24',
    charcoal: '#1C1D24',
    warmCream: '#F6F3EC',
    white: '#FFFFFF',
  },
} as const;

export const defaultDescription = `${site.brandName}. ${site.tagline} Serving ${site.serviceArea} since ${site.established}.`;
