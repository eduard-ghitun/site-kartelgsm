import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, MapPin, Search, Wrench, BatteryCharging, PlugZap, Cpu, Camera, Volume2, Smartphone, ArrowLeftRight, HardDriveDownload, MessageCircle } from 'lucide-react';
import { business, phoneHref, whatsappHref } from '../config/business';
import { equipment } from '../data/equipment';
import { faq } from '../data/faq';
import { prices } from '../data/prices';
import { reviews } from '../data/reviews';
import { services } from '../data/services';
import { ContactActions, FaqList, GalleryCounter, PlaceholderImage, SectionHeading, Seo } from '../components/Shared';
import heroImage from '../assets/images/hero/atelier-masa-de-lucru-1600.webp';
import heroSmall from '../assets/images/hero/atelier-masa-de-lucru-960.webp';
import storeImage from '../assets/images/store/interior-magazin-1600.webp';
import storeSmall from '../assets/images/store/interior-magazin-960.webp';

const icons = [Wrench, BatteryCharging, PlugZap, Cpu, Camera, Volume2, Smartphone, Search, ArrowLeftRight, HardDriveDownload];

export default function HomePage() {
  const [slide, setSlide] = useState(1);
  const reducedMotion = useReducedMotion();
  const active = equipment[slide];
  const previous = () => setSlide((slide + equipment.length - 1) % equipment.length);
  const next = () => setSlide((slide + 1) % equipment.length);
  const whatsapp = whatsappHref('Bună ziua! Aș dori informații despre o reparație.');
  return <>
    <Seo title="Service GSM în Botoșani" description="Informații despre reparații, folii de protecție și transfer de date între telefoane în Botoșani. Explorează serviciile, atelierul și opțiunile de contact." />
    <section className="hero">
      <div className="hero-content">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
          <span className="eyebrow eyebrow-line">{business.address}</span>
          <h1>Telefonul tău,<br /><em>pe mâini bune.</em></h1>
          <p>Reparăm telefoane și te ajutăm cu folii de protecție și transfer de date. Îți explicăm opțiunile și costurile înainte de intervenție.</p>
          <div className="action-row hero-actions">{phoneHref ? <a className="button button-blue" href={phoneHref}>Sună acum <ArrowUpRight size={19} /></a> : <Link className="button button-blue" to="/reparatii">Vezi serviciile <ArrowUpRight size={19} /></Link>}<Link className="text-link" to={phoneHref ? '/reparatii' : '/atelier'}>{phoneHref ? 'Vezi serviciile' : 'Descoperă atelierul'} <ArrowUpRight size={19} /></Link></div>
          <div className="hero-facts"><div><MapPin size={20} aria-hidden="true" /><span>{business.address || business.city}<small>{business.address ? 'România' : 'Adresa exactă în curs de confirmare'}</small></span></div><div><Clock3 size={20} aria-hidden="true" /><span>{business.hours || 'Program în curs de confirmare'}<small>Verifică înainte de vizită</small></span></div></div>
        </motion.div>
      </div>
      <div className="hero-visual"><PlaceholderImage src={heroImage} srcSet={`${heroSmall} 960w, ${heroImage} 1600w`} alt="Masa de lucru din atelierul GSM, cu microscop și instrumente" loading="eager" provisional={false} /><span className="hero-visual-caption">ATELIER · BOTOȘANI</span></div>
    </section>

    <section className="section services-section" id="servicii"><div className="container">
      <div className="section-intro-row"><SectionHeading eyebrow="01 / Servicii" title="Cu ce te putem ajuta?" lead="De la o folie de protecție la o problemă greu de identificat, primul pas este să înțelegem ce ai nevoie pentru dispozitivul tău." /><Link className="text-link intro-link" to="/reparatii">Toate serviciile <ArrowUpRight size={20} /></Link></div>
      <div className="service-editorial"><Link className="service-feature" to={`/reparatii/${services[0].slug}`}><PlaceholderImage src={services[0].image} alt={services[0].imageAlt} provisional={false} /><div className="service-feature-copy"><span className="small-overline">SERVICIU FRECVENT · DE CONFIRMAT</span><h3>{services[0].name}</h3><p>{services[0].short}</p><span className="round-arrow"><ArrowUpRight size={24} /></span></div></Link><div className="service-list">{services.slice(1, 7).map((service, index) => { const Icon = icons[index + 1]; return <Link key={service.slug} to={`/reparatii/${service.slug}`} className="service-row"><span className="service-icon"><Icon size={25} strokeWidth={1.7} /></span><span className="service-row-text"><strong>{service.name}</strong><small>{service.short}</small></span><ArrowUpRight className="row-arrow" size={22} aria-hidden="true" /></Link>; })}</div></div>
      <p className="draft-note">Serviciile din această listă sunt orientative. Disponibilitatea unei intervenții se confirmă pentru fiecare model.</p>
    </div></section>

    <section className="workshop-section"><div className="container workshop-header"><SectionHeading eyebrow="02 / Atelierul nostru" title="Tehnologia din spatele fiecărei reparații." light /><p>Privește spațiul de lucru, instrumentele și interiorul magazinului în fotografiile reale.</p></div><div className="workshop-stage"><div className="workshop-image-wrap"><motion.div key={slide} initial={reducedMotion ? false : { opacity: .7 }} animate={{ opacity: 1 }} transition={{ duration: .3 }}><PlaceholderImage src={active.image} alt={active.alt} provisional={false} /></motion.div></div><div className="workshop-copy"><span className="small-overline">DETALIU DIN ATELIER</span><h3>{active.title}</h3><p>{active.description}</p><p className="workshop-benefit">{active.benefit}</p><div className="gallery-controls"><GalleryCounter current={slide} total={equipment.length} /><div><button type="button" onClick={previous} aria-label="Imaginea anterioară"><ArrowLeft size={23} /></button><button type="button" onClick={next} aria-label="Imaginea următoare"><ArrowRight size={23} /></button></div></div><Link className="text-link light-link" to="/atelier">Descoperă atelierul nostru <ArrowUpRight size={20} /></Link></div></div></section>

    <section className="section process-section"><div className="container"><div className="section-intro-row"><SectionHeading eyebrow="03 / Pași simpli" title="Cum decurge o reparație?" lead="Știi ce se întâmplă cu telefonul tău, de la prima verificare până la testarea finală." /></div><div className="process-grid"><div><span>01</span><h3>Ne aduci telefonul</h3><p>Ne explici problema, iar noi verificăm dispozitivul.</p></div><div><span>02</span><h3>Primești un diagnostic și un preț</h3><p>Îți explicăm ce trebuie reparat și cât costă.</p></div><div><span>03</span><h3>Reparăm și testăm</h3><p>După acordul tău, realizăm intervenția și verificăm funcționarea telefonului.</p></div></div></div></section>

    <section className="section pricing-preview"><div className="container"><div className="section-intro-row"><SectionHeading eyebrow="04 / Informații utile" title="Prețuri și estimări pentru servicii" lead="Prețul final depinde de model și de intervenția necesară. Îți comunicăm costul înainte de lucru." /><Link className="text-link intro-link" to="/preturi">Vezi pagina de prețuri <ArrowUpRight size={20} /></Link></div><div className="price-table-wrap"><table className="price-table"><thead><tr><th>Serviciu</th><th>Preț orientativ</th><th>Durată estimată</th></tr></thead><tbody>{services.slice(0, 5).map((service) => { const found = prices.find(p => p.serviceSlug === service.slug); return <tr key={service.slug}><th scope="row"><Link to={`/reparatii/${service.slug}`}>{service.name} <ArrowUpRight size={16} /></Link></th><td data-label="Preț orientativ">{found?.amount || 'Solicită preț'}</td><td data-label="Durată estimată">{found?.duration || 'După verificare'}</td></tr>; })}</tbody></table></div><p className="table-note">Prețurile și duratele sunt afișate numai după confirmarea lor de către atelier.</p></div></section>

    {reviews.length > 0 && <section className="section reviews-section"><div className="container"><SectionHeading eyebrow="05 / Recenzii verificate" title="Ce spun clienții noștri" /><div className="review-grid">{reviews.map(review => <blockquote key={`${review.name}-${review.date}`}><span aria-label={`${review.rating} stele din 5`}>{'★'.repeat(review.rating)}</span><p>„{review.text}”</p><footer>{review.name} · {review.date}</footer></blockquote>)}</div>{business.googleBusinessUrl && <a className="text-link" href={business.googleBusinessUrl} target="_blank" rel="noopener noreferrer">Vezi recenziile pe Google <ArrowUpRight size={20} /></a>}</div></section>}

    <section className="section faq-section"><div className="container faq-layout"><SectionHeading eyebrow="05 / Întrebări frecvente" title="Răspunsuri pe înțelesul tuturor." lead="Cele mai importante lucruri pe care vrei să le știi înainte să ne aduci dispozitivul." /><FaqList items={faq} /></div></section>

    <section className="contact-home-section"><div className="contact-home-copy"><div><span className="eyebrow">06 / Unde ne găsești</span><h2>Hai să vorbim despre telefonul tău.</h2><p>Spune-ne ce model ai și ce problemă ai observat. Te ajutăm să afli care este următorul pas.</p><div className="contact-facts"><p><MapPin size={20} /> {business.address || `Botoșani · adresa exactă în curs de confirmare`}</p><p><Clock3 size={20} /> {business.hours || 'Program în curs de confirmare'}</p></div><div className="action-row"><ContactActions message="Bună ziua! Aș dori o estimare pentru repararea telefonului meu." />{business.mapsUrl && <a className="button button-outline" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">Indicații Google Maps <ArrowUpRight size={18} /></a>}</div>{!phoneHref && !whatsapp && <p className="contact-pending"><MessageCircle size={18} /> Numărul de telefon și WhatsApp vor fi afișate după confirmare.</p>}</div></div><PlaceholderImage src={storeImage} srcSet={`${storeSmall} 960w, ${storeImage} 1600w`} alt="Interiorul magazinului, cu tejghea și rafturi de accesorii" provisional={false} /></section>
  </>;
}
