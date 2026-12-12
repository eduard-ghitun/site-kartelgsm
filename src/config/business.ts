/** Confirm these fields with the owner before publication. Empty values hide dependent actions. */
type BusinessConfig = {
  name: string; nameConfirmed: boolean; phone: string; whatsapp: string; whatsappDisplay: string; email: string;
  address: string; city: string; hours: string; mapsUrl: string; mapsEmbedUrl: string; googleBusinessUrl: string;
  domain: string; warranty: string; social: { facebook: string; instagram: string; tiktok: string };
};
export const business: BusinessConfig = {
  name: 'Kartel GSM', // Inferred from the project folder; confirm with the owner.
  nameConfirmed: false,
  phone: '',
  whatsapp: '40742222213',
  whatsappDisplay: '0742 222 213',
  email: '',
  address: 'Strada Vârnav nr. 17, Botoșani',
  city: 'Botoșani',
  hours: 'L–V: 09:00–16:00 · S–D: 09:00–13:00',
  mapsUrl: 'https://www.google.com/maps/place/Strada+V%C3%A2rnav+17,+710161+Boto%C8%99ani/@47.7421635,26.6486024,558m/data=!3m2!1e3!4b1!4m6!3m5!1s0x4734e9642fcb56a7:0x3e3cc91beab4fbe9!8m2!3d47.7421599!4d26.6511773!16s%2Fg%2F11zxz0n1vj?entry=ttu',
  mapsEmbedUrl: 'https://www.google.com/maps?q=47.7421599%2C26.6511773&z=17&output=embed',
  googleBusinessUrl: '',
  domain: '',
  warranty: '',
  social: { facebook: 'https://www.facebook.com/daniel.ghitun', instagram: '', tiktok: 'https://www.tiktok.com/@kartelgsmdaniel' },
};

export const phoneHref = business.phone ? `tel:${business.phone.replace(/[^+\d]/g, '')}` : '';
export const whatsappHref = (message: string) => business.whatsapp
  ? `https://wa.me/${business.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
  : '';
