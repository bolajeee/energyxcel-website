// Single source of truth for company facts used across the site.
// Only verified facts belong here. Anything unconfirmed is marked and kept off the page.

export const company = {
  name: 'EnergyXcel Limited',
  shortName: 'EnergyXcel',
  rc: 'RC 7266982',
  incorporated: '15 December 2023',
  address: {
    line1: '32 Alara Street, Onike',
    line2: 'Yaba, Lagos State, Nigeria',
  },
  phone: '+234 803 671 1558',
  phoneHref: 'tel:+2348036711558',
  whatsappHref: 'https://wa.me/2348036711558',
  email: 'info@energyxcelltd.com',
  permit: {
    issuer: 'Nigerian Upstream Petroleum Regulatory Commission (NUPRC)',
    issuerShort: 'NUPRC',
    title: 'Permit to operate as an oil industry service company',
    scope: 'Petroleum products haulage (white products)',
    number: 'NUPRC/OGISP/26/8429299/R417994',
    issued: '11 September 2026',
    expires: '11 September 2027',
  },
  oyoRegistration: 'Registered with the Oyo State Government',
  oyo: {
    issuer: 'Oyo State Bureau of Public Procurement',
    status: 'Registered supplier with the Oyo State Government',
    category: 'E',
    sector: 'Supply',
    dated: '2 February 2026',
    // The certificate is valid for 12 months and must then be renewed.
    validity: '12 months, renewal due February 2027',
  },
  // Supplied by the client: the largest single delivery EnergyXcel can make.
  capacity: {
    perDelivery: '40,000 litres',
    perDeliveryLitres: 40000,
  },
  reference: {
    client: 'High Court of Justice, Oyo State Judiciary',
    place: 'Ibadan',
    delivery: '10,000 litres of AGO (diesel)',
  },
} as const;

export const nav = [
  { href: '/about/', label: 'About' },
  { href: '/products/', label: 'Products and services' },
  { href: '/compliance/', label: 'Compliance' },
  { href: '/contact/', label: 'Contact' },
];

// Documents shown as proof on the site. To add one: put a redacted image and a
// 520px "-thumb" copy in public/docs/, then add an entry here. Images must never
// show directors' personal details, prices or bank details (see CLAUDE.md).
export type DocumentGroup = 'permit' | 'registration' | 'reference';

export const documentGroups: { id: DocumentGroup; title: string }[] = [
  { id: 'permit', title: 'Regulatory permit' },
  { id: 'registration', title: 'Company and supplier registration' },
  { id: 'reference', title: 'Customer reference' },
];

export type CompanyDocument = {
  id: string;
  group: DocumentGroup;
  kind: string;
  title: string;
  issuer: string;
  rows: { label: string; value: string }[];
  image?: { src: string; thumb: string; alt: string; redacted?: string };
  featured?: boolean; // shown on the homepage
};

export const documents: CompanyDocument[] = [
  {
    id: 'nuprc-permit',
    group: 'permit',
    kind: 'Regulatory permit',
    title: 'Permit to operate as an oil industry service company',
    issuer: company.permit.issuer,
    rows: [
      { label: 'Permit number', value: company.permit.number },
      { label: 'Category', value: company.permit.scope },
      { label: 'Issued', value: company.permit.issued },
      { label: 'Valid until', value: company.permit.expires },
    ],
    image: {
      src: '/docs/nuprc-permit.webp',
      thumb: '/docs/nuprc-permit-thumb.webp',
      alt: 'NUPRC permit to operate as an oil industry service company, major category, granted to EnergyXcel Limited for petroleum products haulage (white products), permit number NUPRC/OGISP/26/8429299/R417994, expiring 11 September 2027.',
    },
    featured: true,
  },
  {
    id: 'oyo-supplier',
    group: 'registration',
    kind: 'State registration',
    title: 'Registered supplier certificate',
    issuer: company.oyo.issuer,
    rows: [
      { label: 'Status', value: company.oyo.status },
      { label: 'Category', value: company.oyo.category },
      { label: 'Sector', value: company.oyo.sector },
      { label: 'Issued', value: company.oyo.dated },
      { label: 'Valid for', value: company.oyo.validity },
    ],
    image: {
      src: '/docs/oyo-bpp-supplier.webp',
      thumb: '/docs/oyo-bpp-supplier-thumb.webp',
      alt: 'Oyo State Bureau of Public Procurement certificate stating that EnergyXcel Limited is a registered supplier with the Oyo State Government, category E, sector supply, dated 2 February 2026.',
    },
    featured: true,
  },
  {
    id: 'cac-registration',
    group: 'registration',
    kind: 'Company registration',
    title: 'CAC certified extract, company details',
    issuer: 'Corporate Affairs Commission (CAC)',
    rows: [
      { label: 'Registered name', value: company.name },
      { label: 'Number', value: company.rc },
      { label: 'Incorporated', value: company.incorporated },
      { label: 'Company type', value: 'Private company limited by shares' },
    ],
    image: {
      src: '/docs/cac-status-company.webp',
      thumb: '/docs/cac-status-company-thumb.webp',
      alt: 'Corporate Affairs Commission certified extract showing EnergyXcel Limited, RC number 7266982, registered 15 December 2023, private company limited by shares, status active, principal activity oil and gas services.',
      redacted: 'Company details page only. A personal email address is redacted.',
    },
  },
  {
    id: 'so-1526',
    group: 'reference',
    kind: 'Supply record',
    title: 'Sales order SO-1526',
    issuer: `${company.name} to the ${company.reference.client}`,
    rows: [
      { label: 'Customer', value: `${company.reference.client}, ${company.reference.place}` },
      { label: 'Product', value: 'AGO (diesel)' },
      { label: 'Quantity', value: '10,000 litres' },
      { label: 'Issued', value: '15 September 2026' },
    ],
    image: {
      src: '/docs/sales-order-so1526.webp',
      thumb: '/docs/sales-order-so1526-thumb.webp',
      alt: 'EnergyXcel sales order SO-1526 to the Chief Registrar, High Court of Justice, Oyo State Judiciary, Ibadan, for 10,000 units of AGO, dated 15 September 2026. Prices, totals and bank details are redacted.',
      redacted: 'Prices, totals, bank details and a staff email are redacted.',
    },
  },
];

// The order-to-delivery process, matching the investor proposal
export const processSteps = [
  { title: 'Request', text: 'You send the product, quantity in litres and the delivery address.' },
  { title: 'Confirm', text: 'We confirm specification, quantity, price for the day and delivery timing in writing.' },
  { title: 'Dispatch', text: 'A tanker is loaded and dispatched, with the driver and truck details shared with you.' },
  { title: 'Deliver', text: 'Product is discharged at your site and quantity is checked with your team.' },
  { title: 'Document', text: 'You receive the delivery note and invoice for your records.' },
];

export const commitments = [
  { title: 'On time', text: 'Delivery windows agreed up front, and updates if anything on the road changes.' },
  { title: 'On spec', text: 'The product and quantity you ordered, checked at discharge with your team.' },
  { title: 'On call', text: 'A named contact who answers the phone and WhatsApp during and after delivery.' },
];

// Who EnergyXcel supplies. Shown on the About and Products pages.
export const audiences = [
  { icon: 'landmark', label: 'Courts, ministries and public institutions' },
  { icon: 'building-2', label: 'Factories, offices and estates on generator power' },
  { icon: 'gauge', label: 'Construction sites and heavy plant' },
  { icon: 'truck', label: 'Transport and logistics fleets' },
];
