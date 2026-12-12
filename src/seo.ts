import { business } from './config/business';
import { services, type Service } from './data/services';

export type SeoPage = { path: string; title: string; description: string };

export const staticSeo = {
  home: {
    path: '/',
    title: 'Service GSM și reparații telefoane în Botoșani',
    description: 'Kartel GSM din Botoșani: reparații telefoane, diagnosticare, folii de protecție și transfer de date. Ne găsești pe Strada Vârnav nr. 17.',
  },
  repairs: {
    path: '/reparatii',
    title: 'Reparații telefoane și servicii GSM în Botoșani',
    description: 'Explorează serviciile Kartel GSM din Botoșani: baterii, conectori de încărcare, placă de bază, camere, software, folii și transfer de date.',
  },
  pricing: {
    path: '/preturi',
    title: 'Prețuri reparații telefoane în Botoșani',
    description: 'Alege marca, modelul și serviciul dorit. Cere o estimare de preț de la Kartel GSM Botoșani înainte de a aduce telefonul la atelier.',
  },
  workshop: {
    path: '/atelier',
    title: 'Atelier service GSM în Botoșani',
    description: 'Vezi fotografii reale din atelierul Kartel GSM Botoșani și află cum sunt verificate telefoanele și componentele electronice.',
  },
  about: {
    path: '/despre-noi',
    title: 'Despre serviceul GSM din Botoșani',
    description: 'Află cum lucrăm la Kartel GSM Botoșani: verificăm dispozitivul, explicăm opțiunile și comunicăm costul înainte de intervenție.',
  },
  contact: {
    path: '/contact',
    title: 'Contact service GSM Botoșani',
    description: `Găsește Kartel GSM la ${business.address}. Vezi programul, harta și opțiunile de contact prin WhatsApp, Facebook și TikTok.`,
  },
  privacy: {
    path: '/confidentialitate',
    title: 'Politica de confidențialitate',
    description: 'Cum funcționează formularul WhatsApp, statisticile de trafic și serviciile externe folosite pe siteul Kartel GSM.',
  },
  cookies: {
    path: '/cookies',
    title: 'Politica de cookies',
    description: 'Informații despre cookies, Vercel Web Analytics, Google Maps și celelalte servicii externe folosite pe siteul Kartel GSM.',
  },
} satisfies Record<string, SeoPage>;

export function serviceSeo(service: Service): SeoPage {
  return {
    path: `/reparatii/${service.slug}`,
    title: `${service.name} în Botoșani`,
    description: `${service.name} la Kartel GSM Botoșani. ${service.short}`,
  };
}

export const publicSeoPages: SeoPage[] = [
  staticSeo.home,
  staticSeo.repairs,
  ...services.map(serviceSeo),
  staticSeo.pricing,
  staticSeo.workshop,
  staticSeo.about,
  staticSeo.contact,
  staticSeo.privacy,
  staticSeo.cookies,
];

export function canonicalUrl(path: string): string {
  const base = business.domain.replace(/\/$/, '');
  return `${base}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
}

export function localBusinessSchema() {
  if (!business.nameConfirmed || !business.address || !business.domain) return null;
  const base = business.domain.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${base}/#localbusiness`,
    name: business.name,
    url: `${base}/`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.split(',')[0].trim(),
      addressLocality: business.city,
      addressCountry: 'RO',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 47.7421599, longitude: 26.6511773 },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '16:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '09:00', closes: '13:00' },
    ],
    hasMap: business.mapsUrl,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  if (!items.length || !business.domain) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function breadcrumbItemsForPath(path: string): { name: string; path: string }[] {
  if (path === '/') return [];
  const service = services.find(item => path === `/reparatii/${item.slug}`);
  if (service) return [
    { name: 'Acasă', path: '/' },
    { name: 'Reparații', path: '/reparatii' },
    { name: service.name, path },
  ];
  const labels: Record<string, string> = {
    '/reparatii': 'Reparații',
    '/preturi': 'Prețuri',
    '/atelier': 'Atelierul nostru',
    '/despre-noi': 'Despre noi',
    '/contact': 'Contact',
    '/confidentialitate': 'Confidențialitate',
    '/cookies': 'Cookies',
  };
  return labels[path] ? [{ name: 'Acasă', path: '/' }, { name: labels[path], path }] : [];
}

export function pageStructuredData(path: string): object[] {
  if (!publicSeoPages.some(page => page.path === path)) return [];
  return [localBusinessSchema(), breadcrumbSchema(breadcrumbItemsForPath(path))].filter((node): node is NonNullable<typeof node> => node !== null);
}
