export const site = {
  name: 'CQ Buddy',
  tagline: 'Trip planning and local help in Chongqing.',
  url: 'https://www.cqbuddy.com',
  supportEmail: 'inquiry@cqbuddy.com',
  whatsappName: 'cqbuddy',
  supportHours: '09:00–22:00 (China time)',
  responsePromise: 'Concierge support',
};

const whatsappNumber = import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim();
export const whatsappUrl = whatsappNumber && /^[1-9]\d{6,14}$/.test(whatsappNumber)
  ? `https://wa.me/${whatsappNumber}`
  : undefined;

export function contactLink(message: string) {
  return whatsappUrl
    ? `${whatsappUrl}?text=${encodeURIComponent(message)}`
    : `mailto:${site.supportEmail}?subject=${encodeURIComponent('CQ Buddy inquiry')}&body=${encodeURIComponent(message)}`;
}

export const publishedLocales = ['en', 'zh'];
export const allLocales = ['en', 'zh', 'ms', 'ko', 'ja'];

export const nav = [
  { href: '/en/services/', label: 'Services' },
  { href: '/en/tours/', label: 'Tours' },
  { href: '/en/guide/', label: 'Free guides' },
  { href: '/en/travel-kit/', label: 'Travel kit' },
];
