import workshopPhoto from '../assets/images/hero/atelier-masa-de-lucru-1600.webp';
import microscopePhoto from '../assets/images/equipment/microscop-atelier-1600.webp';
import shopPhoto from '../assets/images/store/interior-magazin-1600.webp';

export type Equipment = { title: string; description: string; benefit: string; details?: string[]; image: string; alt: string; confirmed: boolean };
export const equipment: Equipment[] = [
  { title: 'Masa de lucru', description: 'O privire reală asupra spațiului în care sunt verificate dispozitivele.', benefit: 'Poți vedea atelierul în care ajunge telefonul tău.', image: workshopPhoto, alt: 'Masa de lucru din atelier, cu microscop, instrumente și aparate de măsură', confirmed: true },
  { title: 'Microscop optic de înaltă precizie', description: 'Folosim un microscop optic de înaltă precizie pentru identificarea și repararea defectelor invizibile cu ochiul liber.', benefit: 'Acesta ne permite să intervenim direct asupra componentelor microscopice ale plăcii de bază, cu un nivel ridicat de precizie.', details: ['Diagnosticarea plăcilor de bază.', 'Identificarea fisurilor și a urmelor de oxidare.', 'Înlocuirea microcomponentelor electronice.', 'Lipirea și sudarea componentelor electronice.', 'Realizarea microsudurilor de precizie.', 'Verificarea calității reparațiilor.'], image: microscopePhoto, alt: 'Microscop optic albastru și instrumente pentru lucrul la componente electronice', confirmed: true },
  { title: 'Interiorul magazinului', description: 'O vedere a spațiului de primire și a accesoriilor expuse.', benefit: 'Poți recunoaște interiorul când ajungi la magazin.', image: shopPhoto, alt: 'Interiorul magazinului Kartel GSM, cu rafturi de accesorii și tejghea', confirmed: true },
];
