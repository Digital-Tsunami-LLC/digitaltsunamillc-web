// Single source of truth for contact details, hours, services and sister sites.
// Change a value here and it updates everywhere on the site.

export const site = {
  name: 'Digital Tsunami LLC',
  short: 'Digital Tsunami',
  url: 'https://www.digitaltsunamillc.com',
  email: 'info@digitaltsunamillc.com',
  phone: '561-570-5414',
  phoneHref: 'tel:+15615705414',
  // Street address intentionally not published (Will's request).
  address: {
    city: 'Port St. Lucie',
    region: 'FL',
  },
  hours: 'Monday to Friday, 9:00 AM to 5:00 PM',
  afterHours: '24/7/365 support for contracted clients (after hours and weekends at a discounted rate)',
  tagline: 'Managed IT, cybersecurity and business technology for small businesses and nonprofits. Remote support anywhere, onsite in the Treasure Coast and South Florida.',
  serviceAreas: ['Indian River County', 'St. Lucie County', 'Martin County', 'Palm Beach County', 'Broward County'],
  remote: 'Remote support across North America',
  spanish: 'Spanish-speaking staff available',
  social: {
    facebook: 'https://www.facebook.com/DigitalTsunamiLLC/',
  },
  // Not shown until confirmed by Will.
  founded: null,
};

// Services: one page each. `slug` is the URL, `nav` is the short menu label.
export const services = [
  {
    slug: 'managed-it',
    nav: 'Managed IT',
    title: 'Managed IT Services',
    summary: 'Your outsourced IT department: monitoring, patching, help desk and onsite support for one predictable monthly fee.',
    icon: 'server',
  },
  {
    slug: 'it-consulting',
    nav: 'IT Consulting',
    title: 'IT Consulting',
    summary: 'Straight answers on technology decisions: assessments, planning, budgets, projects and vendor management.',
    icon: 'compass',
  },
  {
    slug: 'cybersecurity',
    href: 'https://dtcybersecurity.com/', // Cybersecurity lives on the sister site (Will, 2026-12-12)
    nav: 'Cybersecurity',
    title: 'Cybersecurity',
    summary: 'Firewalls, endpoint protection, email security, MFA and staff training that keep attackers out and insurers happy.',
    icon: 'shield',
  },
  {
    slug: 'network-wireless',
    nav: 'Network & Wireless',
    title: 'Network & Wireless',
    summary: 'Business-grade wired and Wi-Fi networks designed, installed and managed for full coverage and seamless roaming.',
    icon: 'wifi',
  },
  {
    slug: 'cloud-microsoft-365',
    nav: 'Cloud & Microsoft 365',
    title: 'Cloud & Microsoft 365',
    summary: 'Microsoft 365, Entra ID, Teams, SharePoint and cloud migrations, set up securely and managed for you.',
    icon: 'cloud',
  },
  {
    slug: 'backup-recovery',
    nav: 'Backup & Recovery',
    title: 'Backup & Disaster Recovery',
    summary: 'Image-level backups, cloud copies and tested restores so ransomware, hardware failure or a hurricane does not stop your business.',
    icon: 'backup',
  },
  {
    slug: 'voip',
    nav: 'Business VoIP',
    title: 'Business VoIP Phone Systems',
    summary: 'Cloud phone systems with desk phones, mobile apps, auto attendants and call routing, installed and supported locally.',
    icon: 'phone',
  },
];

// Sister sites linked from the footer and relevant pages.
export const sisterSites = [
  {
    name: 'DT Cyber Security',
    url: 'https://dtcybersecurity.com',
    blurb: 'Security awareness training, email phishing testing and NIST assessments for small businesses and nonprofits.',
  },
  {
    name: 'The Guided Faith Browser project',
    url: 'https://www.guidedfaithbrowser.org',
    blurb: 'A free, family-safe Christian web browser for Windows, built for families, churches and schools.',
  },
];

// Vendors we work with. Shown as plain text (not partner badges) until partner status is confirmed.
export const vendors = ['Microsoft', 'Cisco', 'Dell', 'SonicWall', 'HP', 'Apple', 'AT&T'];
