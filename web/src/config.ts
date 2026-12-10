export const site = {
  name: 'CQ Buddy',
  tagline: 'Trip planning and local help in Chongqing.',
  url: 'https://www.cqbuddy.com',
  supportEmail: 'inquiry@cqbuddy.com',
  supportHours: '09:00–22:00 (China time)',
  responsePromise: 'Concierge support',
};

// Public customer contact confirmed by the business owner.
export const whatsappNumber = '8618584636686';
export const whatsappUrl = `https://wa.me/${whatsappNumber}`;
export const whatsappQrUrl = 'https://wa.me/qr/VAVO3LJQXWVUD1?s=p';

export function contactLink(message: string) {
  return `${whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const publishedLocales = ['en', 'zh'];
export const allLocales = ['en', 'zh', 'ms', 'ko', 'ja'];

export const nav = [
  { href: '/en/services/', label: 'Services' },
  { href: '/en/tours/', label: 'Tours' },
  { href: '/en/guide/', label: 'Free guides' },
  { href: '/en/travel-kit/', label: 'Travel kit' },
];
