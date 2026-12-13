// Managed IT pricing used by the "Get Your Price" calculator (/pricing) and the VoIP page.
// All prices are USD per month on an annual agreement. Change a number here and the site updates.

export const pricing = {
  // Managed units = computers (Windows/Mac/Chromebook laptops, desktops, Windows tablets)
  //               + servers + cloud services (each Microsoft 365 / Google Workspace tenant).
  remoteRate: 125.0,          // per managed unit, remote support
  volumeRate: 115.0,          // per managed unit when the count is above volumeThreshold (remote)
  volumeThreshold: 30,        // more than 30 managed units -> volumeRate on every unit
  onsiteRate: 150.0,          // per managed unit when onsite support is included
  cloudAlwaysRemote: true,    // cloud services stay at the remote rate even with onsite support
  minimumUnits: 5,            // billed for at least 5 managed units

  addOns: {
    antivirus: { label: 'Live anti-virus', price: 3.85, per: 'Windows device' },        // Windows PCs + servers; not available for Mac/Chromebook
    training: { label: 'Security awareness training: monthly staff training videos and phishing email testing', price: 4.5, per: 'user' },
    voip: { label: 'Cloud VoIP phone system', price: 19.99, per: 'seat' },
  },

  setupFee: 0,                // onboarding currently waived
  setupFeeNote: 'Onboarding fee currently waived',
};

// Nonprofit rates (Will, 2026-12-12). NOT listed anywhere on the site: used only to build a
// nonprofit visitor's estimate in the /pricing calculator. No volume discount.
export const nonprofitPricing = {
  remoteRate: 100.0,          // per managed unit, remote support
  volumeRate: 100.0,          // no volume discount above volumeThreshold
  volumeThreshold: 30,
  onsiteRate: 105.0,          // per managed unit with onsite support
  cloudAlwaysRemote: false,   // with onsite, cloud services are $105 too (Will, 2026-12-13)
  minimumUnits: 5,
  addOns: {
    antivirus: { price: 3.85 },
    training: { price: 4.5 },
    voip: { price: 19.99 },
  },
};

// Headline benefit, shown highlighted above the included list.
export const headline = 'Unlimited support time, Monday to Friday, 9:00 AM to 5:00 PM';

export const included = [
  'Microsoft 365 managed to Microsoft best practices for accounts and access',
  'User account setup and disabling',
  'SharePoint setup and management',
  'Active Directory management, including user accounts',
  'PC management, with discounted hardware orders',
  'Software ordering and installation',
  'Router and firewall management',
  'Network switch management',
  'Wi-Fi configuration and management',
  'DNS management for Microsoft 365',
  'Scan to email, and scan to folder (with a server)',
  'Microsoft 365 add-ons as needed',
  'AI integration for Microsoft 365 (limited)',
  'After-hours and weekend support at a discounted rate',
];

export const onsiteCounties = ['Indian River', 'St. Lucie', 'Martin', 'Palm Beach', 'Broward'];
