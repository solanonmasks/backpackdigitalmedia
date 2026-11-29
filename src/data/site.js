// ✏️ Site-wide details. Change them here and every page updates.

export const contact = {
  email: 'contact@backpackdigitalmedia.com',
  phone: '(604) 442-3722',
  phoneLink: 'tel:+16044423722', // same number, in the format phones use to dial
  addressLine1: 'Unit 209 - 5729 West Boulevard',
  addressLine2: 'Vancouver, BC',
  hoursDays: 'Monday to Friday',
  hoursTime: '8:30am to 5:30pm',
  // "Get directions" link (opens our Google Maps listing).
  mapLink: 'https://www.google.com/maps?cid=5519374027441886632',
};

// ✏️ Social profiles shown in the footer. Paste the full address between the quotes.
// Any line left empty ('') is simply not shown.
export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/backpackdigitalmedia/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61585973317451' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/backpack-digital-media/' },
  { label: 'YouTube', href: '' },
];

// ✏️ Client reviews shown on the homepage. Copy each one word for word.
// To add another, copy a line, paste it below and change the text and name.
export const reviews = [
  {
    text: 'I recently hired Backpack to help with some content creation services and video editing for my business and was very happy with the quality of their services. They are great at what they do! I highly recommend - 5 Stars.',
    name: 'Alex Maldeis',
    source: 'Google review',
  },
];

// ✏️ Tracking. Paste the IDs between the quotes and the code goes on every page.
// Left empty (''), nothing is added to the site.
//   metaPixelId: the number from Meta Events Manager, e.g. '123456789012345'
//   googleTagId: from Google Ads or Analytics, e.g. 'AW-123456789' or 'G-ABC123XYZ'
export const tracking = {
  metaPixelId: '',
  googleTagId: '',
};

// Where the contact form sends its data.
// Leave this empty ('') and the form opens the visitor's email app with
// everything filled in (same as the design prototype).
// To use a real form service (for example Formspree, Basin or Web3Forms),
// paste the URL they give you here. The service must accept a POST with
// form data and send it to contact@backpackdigitalmedia.com.
export const FORM_ENDPOINT = 'https://formspree.io/f/mjygqezg';

// Main navigation links (used in the top nav).
export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About Us' },
  { href: '/digital-marketing/', label: 'Digital Marketing' },
  { href: '/recruitment-marketing/', label: 'Recruitment Marketing' },
  { href: '/case-studies/', label: 'Case Studies' },
];

// Footer links.
export const footerLinks = [
  ...navLinks,
  { href: '/contractor-marketing/', label: 'Contractor marketing' },
  { href: '/contact/', label: 'Contact' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/terms/', label: 'Terms & Conditions' },
];
