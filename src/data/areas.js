// Onsite service-area pages (Will approved city/county pages 2026-12-19).
// One page per county at /service-area/<slug>. Lead with remote support anywhere; onsite is the extra.
// Facts here describe Digital Tsunami only from the project docs; no response times, client names or
// reviews are claimed. Cities are listed so visitors (and search engines) can see who we visit onsite.

export const areas = [
  {
    slug: 'indian-river-county',
    county: 'Indian River County',
    short: 'Indian River',
    title: 'Managed IT Services Vero Beach & Indian River County',
    h1: 'Managed IT services in Indian River County',
    description: 'Managed IT, Microsoft 365, networking, backup and VoIP for small businesses and nonprofits in Vero Beach and Sebastian, with onsite visits and remote help.',
    cities: ['Vero Beach', 'Sebastian', 'Fellsmere', 'Indian River Shores', 'Orchid'],
    lead: 'IT support for small businesses and nonprofits from Sebastian to Vero Beach: remote help the moment you need it, and a technician at your door when the job calls for one.',
    intro: [
      'Indian River County is the northern edge of our onsite service area. Most of what keeps an office running, such as updates, monitoring, user accounts and Microsoft 365, we handle remotely, so you get help right away without waiting for someone to drive over.',
      'When a problem needs hands on the hardware, such as a new network switch, a Wi-Fi upgrade, a server or a desk-by-desk computer rollout, we schedule an onsite visit to your office in Vero Beach, Sebastian or anywhere else in the county.',
    ],
    faqs: [
      { q: 'Do you provide onsite IT support in Vero Beach and Sebastian?', a: 'Yes. Indian River County, including Vero Beach, Sebastian and Fellsmere, is part of our onsite service area. Day-to-day support is remote, and we schedule onsite visits for work that needs someone in the office.' },
    ],
  },
  {
    slug: 'st-lucie-county',
    county: 'St. Lucie County',
    short: 'St. Lucie',
    title: 'Managed IT Services Port St. Lucie & Fort Pierce, FL',
    h1: 'Managed IT services in Port St. Lucie and St. Lucie County',
    description: 'Managed IT, Microsoft 365, networking, backup and VoIP for small businesses and nonprofits in Port St. Lucie and Fort Pierce. Remote help plus onsite visits.',
    cities: ['Port St. Lucie', 'Fort Pierce', 'Tradition', 'St. Lucie Village', 'Hutchinson Island'],
    lead: 'Our home county. Port St. Lucie and Fort Pierce businesses and nonprofits get remote help right away and onsite visits when the work needs a technician in the room.',
    intro: [
      'Digital Tsunami is based in Port St. Lucie, so St. Lucie County is the center of our onsite service area. We look after small offices, professional practices and nonprofits from Tradition and Port St. Lucie up to Fort Pierce.',
      'Most support happens remotely: monitoring, patching, help desk, user setup and Microsoft 365. Onsite visits cover what can\'t be done from a distance, such as cabling, network and firewall installs, new computers and office moves.',
    ],
    faqs: [
      { q: 'Are you based in Port St. Lucie?', a: 'Yes. Digital Tsunami LLC is based in Port St. Lucie, Florida. We support St. Lucie County businesses remotely and onsite, and clients anywhere in North America remotely.' },
      { q: 'Do you serve Fort Pierce?', a: 'Yes. Fort Pierce and the rest of St. Lucie County are part of our onsite service area.' },
    ],
  },
  {
    slug: 'martin-county',
    county: 'Martin County',
    short: 'Martin',
    title: 'Managed IT Services Martin County, FL | Stuart & Palm City',
    h1: 'Managed IT services in Martin County',
    description: 'Managed IT, Microsoft 365, networking, backup and VoIP for small businesses and nonprofits in Stuart, Palm City, Jensen Beach and Hobe Sound.',
    cities: ['Stuart', 'Palm City', 'Jensen Beach', 'Hobe Sound', 'Port Salerno', 'Indiantown'],
    lead: 'From Jensen Beach and Stuart down to Hobe Sound: managed IT for small businesses and nonprofits, with remote help the same day and onsite visits when needed.',
    intro: [
      'Martin County sits in the middle of our onsite service area, between St. Lucie and Palm Beach Counties. Offices in Stuart, Palm City, Jensen Beach and Hobe Sound get the same plan as everyone else: unlimited support time on weekdays, handled remotely whenever possible.',
      'When the work needs a visit, such as a new firewall, Wi-Fi coverage for a larger space, a server, or setting up a new office, we come to you.',
    ],
    faqs: [
      { q: 'Do you provide IT support in Stuart and Palm City?', a: 'Yes. Stuart, Palm City, Jensen Beach, Hobe Sound and the rest of Martin County are part of our onsite service area.' },
    ],
  },
  {
    slug: 'palm-beach-county',
    county: 'Palm Beach County',
    short: 'Palm Beach',
    title: 'Managed IT Services Palm Beach County | Jupiter to Boca',
    h1: 'Managed IT services in Palm Beach County, from Jupiter to Boca Raton',
    description: 'Managed IT, Microsoft 365, networking, backup and VoIP for small businesses and nonprofits in Jupiter, West Palm Beach, Delray Beach, Boca Raton and nearby.',
    cities: ['Jupiter', 'Tequesta', 'Palm Beach Gardens', 'West Palm Beach', 'Royal Palm Beach', 'Wellington', 'Greenacres', 'Lake Worth Beach', 'Boynton Beach', 'Delray Beach', 'Boca Raton'],
    lead: 'Jupiter, Palm Beach Gardens, West Palm Beach, Delray Beach, Boca Raton and everywhere in between: managed IT for small businesses and nonprofits, remote first and onsite when needed.',
    intro: [
      'Palm Beach County is the largest part of our onsite service area, from Jupiter and Tequesta in the north through West Palm Beach and Wellington to Delray Beach and Boca Raton in the south.',
      'Day-to-day support, including monitoring, updates, help desk and Microsoft 365, is handled remotely so you aren\'t waiting on traffic on I-95. When a job needs a technician onsite, such as network and Wi-Fi work, firewalls, servers or a new office, we schedule a visit.',
      'Our team includes Spanish-speaking staff, so your employees can get help in English or Spanish.',
    ],
    faqs: [
      { q: 'Do you provide IT support in Jupiter, FL?', a: 'Yes. Jupiter and Tequesta are part of our Palm Beach County onsite service area. Support is remote first, with onsite visits scheduled when the work needs them.' },
      { q: 'Do you serve Delray Beach and Boca Raton?', a: 'Yes. Delray Beach, Boca Raton, Boynton Beach and the rest of south Palm Beach County are in our onsite service area.' },
    ],
  },
  {
    slug: 'broward-county',
    county: 'Broward County',
    short: 'Broward',
    title: 'Managed IT Services Broward County, FL | Fort Lauderdale',
    h1: 'Managed IT services in Broward County',
    description: 'Managed IT, Microsoft 365, networking, backup and VoIP for small businesses and nonprofits in Fort Lauderdale, Coral Springs, Margate, Hollywood and nearby.',
    cities: ['Fort Lauderdale', 'Coral Springs', 'Parkland', 'Margate', 'Coconut Creek', 'Pompano Beach', 'Tamarac', 'Sunrise', 'Plantation', 'Weston', 'Hollywood'],
    lead: 'Fort Lauderdale, Coral Springs, Margate, Hollywood and across Broward: managed IT for small businesses and nonprofits, with remote help right away and onsite visits when needed.',
    intro: [
      'Broward County is the southern end of our onsite service area. Because most IT work happens remotely, Broward offices get the same fast help as everyone else: updates, monitoring, help desk, user accounts and Microsoft 365 handled without waiting for a visit.',
      'For work that needs a technician on site, such as structured cabling, network switches, firewalls, Wi-Fi or servers, we schedule visits across the county, from Parkland and Coral Springs to Fort Lauderdale and Hollywood.',
      'Our team includes Spanish-speaking staff, so your employees can get help in English or Spanish.',
    ],
    faqs: [
      { q: 'Do you provide IT support in Fort Lauderdale?', a: 'Yes. Fort Lauderdale and the rest of Broward County, including Coral Springs, Margate, Plantation and Hollywood, are part of our onsite service area.' },
    ],
  },
];
