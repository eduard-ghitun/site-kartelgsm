import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { business, phoneHref, whatsappHref } from '../config/business';
import { Breadcrumbs, ContactActions, PlaceholderImage, SectionHeading, Seo } from '../components/Shared';
import storeInterior from '../assets/images/new/interior-accesorii.webp';
import storeExterior from '../assets/images/new/exterior-magazin.webp';

export function AboutPage() { return <>
  <Seo title="Despre noi" description="Află cum abordăm evaluarea și repararea telefoanelor: explicații clare, cost comunicat înainte de intervenție și atenție la dispozitiv." breadcrumbs={[{ name: 'Acasă', path: '/' }, { name: 'Despre noi', path: '/despre-noi' }]} />
  <section className="about-hero"><div className="container"><Breadcrumbs items={[{ name: 'Despre noi' }]} /><div className="about-hero-grid"><div><span className="eyebrow eyebrow-line">Despre noi</span><h1>Reparații explicate pe înțelesul tău.</h1><p>Un telefon defect încurcă multe lucruri de zi cu zi. De aceea, vrem să știi ce verificăm, ce opțiuni ai și cât costă înainte să înceapă intervenția.</p></div><div className="about-hero-photo"><PlaceholderImage src={storeInterior} alt="Interiorul magazinului Kartel GSM, cu zona de primire și accesorii expuse" loading="eager" provisional={false} /><p>Aici te primim, discutăm problema și preluăm dispozitivul pentru verificare.</p></div></div></div></section>
  <section className="section about-values"><div className="container"><SectionHeading eyebrow="Modul nostru de lucru" title="Claritate la fiecare pas." /><div className="values-list"><article><span>01</span><div><h3>Ascultăm problema</h3><p>Ne spui ce ai observat și când a apărut problema.</p></div></article><article><span>02</span><div><h3>Verificăm dispozitivul</h3><p>Identificăm cauza înainte să recomandăm o intervenție.</p></div></article><article><span>03</span><div><h3>Explicăm opțiunile</h3><p>Discutăm costul, durata estimată și pașii următori.</p></div></article></div></div></section>
  <section className="section dark-cta"><div className="container cta-grid"><div><span className="eyebrow">O întrebare simplă este un început bun</span><h2>Spune-ne ce s-a întâmplat cu telefonul tău.</h2><p>Ne poți descrie problema în cuvintele tale.</p></div><ContactActions light /></div></section>
</>; }

function ContactWhatsAppForm() {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const firstName = String(form.get('prenume') || '').trim();
    const lastName = String(form.get('nume') || '').trim();
    const phone = String(form.get('telefon') || '').trim();
    const problem = String(form.get('problema') || '').trim();
    if (!firstName || !lastName || !phone || !problem) return;
    const message = `Bună ziua! Mă numesc ${firstName} ${lastName}.\nNumăr de telefon: ${phone}\nProblema: ${problem}`;
    const url = whatsappHref(message);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return <section className="section contact-form-section" id="formular-contact">
    <div className="container contact-form-layout">
      <div><SectionHeading eyebrow="Scrie-ne" title="Descrie-ne problema telefonului." lead="Completează datele și mesajul. Îți pregătim conversația în WhatsApp." /><p className="contact-form-note">Mesajul se deschide în WhatsApp pentru confirmare și trimitere.</p></div>
      <form className="contact-request-form" onSubmit={submit}>
        <div className="contact-form-fields">
          <label htmlFor="contact-nume">Nume<input id="contact-nume" name="nume" type="text" autoComplete="family-name" required /></label>
          <label htmlFor="contact-prenume">Prenume<input id="contact-prenume" name="prenume" type="text" autoComplete="given-name" required /></label>
          <label htmlFor="contact-telefon">Număr de telefon<input id="contact-telefon" name="telefon" type="tel" inputMode="tel" autoComplete="tel" minLength={8} required /></label>
        </div>
        <div className="contact-problem-chat">
          <div className="chat-heading"><MessageCircle size={22} /><div><strong>Care este problema?</strong><span>Scrie-ne ce ai observat la dispozitiv.</span></div></div>
          <label htmlFor="contact-problema">Problema</label>
          <textarea id="contact-problema" name="problema" rows={6} placeholder="De exemplu: telefonul nu se mai încarcă..." required />
          <button className="button button-blue" type="submit"><MessageCircle size={19} /> Trimite mesaj</button>
        </div>
      </form>
    </div>
  </section>;
}

export function ContactPage() {
  const whatsapp = whatsappHref('Bună ziua! Aș dori informații despre o reparație.');
  return <>
    <Seo title="Contact" description="Adresa, programul, numărul WhatsApp și paginile sociale ale atelierului Kartel GSM din Botoșani." breadcrumbs={[{ name: 'Acasă', path: '/' }, { name: 'Contact', path: '/contact' }]} />
    <section className="page-hero page-hero-light"><div className="container"><Breadcrumbs items={[{ name: 'Contact' }]} /><div className="page-hero-grid"><div><span className="eyebrow eyebrow-line">Contact · Botoșani</span><h1>Suntem aici să te ajutăm.</h1></div><p>Spune-ne ce problemă are telefonul sau vino cu el la atelier. Verifică datele afișate înainte de vizită.</p></div></div></section>
    <section className="section contact-page-section"><div className="container contact-page-grid"><div className="contact-details"><span className="eyebrow">Date de contact</span><h2>{business.name}</h2><div className="contact-detail"><MapPin size={24} /><div><strong>Adresă</strong><p>{business.address || `Botoșani, România · adresa exactă în curs de confirmare`}</p></div></div><div className="contact-detail"><Clock3 size={24} /><div><strong>Program</strong><p>{business.hours || 'Programul va fi publicat după confirmare.'}</p></div></div>{business.phone && <div className="contact-detail"><Phone size={24} /><div><strong>Telefon</strong><a href={phoneHref}>{business.phone}</a></div></div>}{business.email && <div className="contact-detail"><Mail size={24} /><div><strong>Email</strong><a href={`mailto:${business.email}`}>{business.email}</a></div></div>}<div className="action-row">{phoneHref && <a className="button button-blue" href={phoneHref}><Phone size={19} /> Sună acum</a>}{whatsapp && <a className="button button-outline" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> WhatsApp</a>}{business.mapsUrl && <a className="button button-outline" href={business.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={19} /> Indicații Google Maps</a>}</div>{!phoneHref && !whatsapp && <p className="contact-pending">Numărul de telefon și WhatsApp vor fi afișate aici după confirmare.</p>}</div><div className="contact-visual"><PlaceholderImage src={storeExterior} provisional={false} alt="Intrarea în magazinul Kartel GSM din Botoșani" /><p className="photo-note">Intrarea Kartel GSM — caută firma de deasupra vitrinei.</p><div className="map-preview"><MapPin size={28} /><div><strong>Găsește atelierul în Botoșani</strong><p>{business.address || 'Adresa și indicațiile vor fi publicate în curând.'}</p></div>{business.mapsUrl && <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">Deschide harta <ArrowUpRight size={17} /></a>}</div></div></div></section>
    <section className="contact-map-section" aria-labelledby="contact-map-title"><div className="container"><div className="contact-map-heading"><div><span className="eyebrow">Locația atelierului</span><h2 id="contact-map-title">Ne găsești pe Strada Vârnav.</h2><p>{business.address}</p></div><a className="button button-outline" href={business.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={19} /> Deschide în Google Maps</a></div><div className="contact-map-frame"><iframe title="Harta către Kartel GSM, Strada Vârnav nr. 17, Botoșani" src={business.mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></div></section>
    <ContactWhatsAppForm />
    <section className="contact-social-strip"><div className="container"><h2>Scrie-ne sau urmărește-ne</h2><div className="contact-social-links">{whatsapp && <a className="social-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer"><strong>WhatsApp</strong><span>{business.whatsappDisplay}</span><ArrowUpRight size={20} /></a>}{business.social.facebook && <a className="social-facebook" href={business.social.facebook} target="_blank" rel="noopener noreferrer"><strong>Facebook</strong><span>Profil Facebook</span><ArrowUpRight size={20} /></a>}{business.social.instagram && <a className="social-instagram" href={business.social.instagram} target="_blank" rel="noopener noreferrer"><strong>Instagram</strong><span>Profil Instagram</span><ArrowUpRight size={20} /></a>}{business.social.tiktok && <a className="social-tiktok" href={business.social.tiktok} target="_blank" rel="noopener noreferrer"><strong>TikTok</strong><span>@kartelgsmdaniel</span><ArrowUpRight size={20} /></a>}</div></div></section>
    <section className="section contact-help"><div className="container"><SectionHeading eyebrow="Înainte de vizită" title="Ce să ne spui?" /><div className="process-grid"><div><span>01</span><h3>Modelul telefonului</h3><p>Dacă îl știi, notează marca și modelul exact.</p></div><div><span>02</span><h3>Ce nu funcționează</h3><p>Descrie cât mai simplu simptomele observate.</p></div><div><span>03</span><h3>De când se întâmplă</h3><p>Spune-ne dacă problema a apărut brusc sau treptat.</p></div></div></div></section>
  </>;
}

export function PrivacyPage() { return <>
  <Seo title="Politica de confidențialitate" description="Informații despre datele personale, legăturile externe și modul în care acest website tratează solicitările de contact." breadcrumbs={[{ name: 'Acasă', path: '/' }, { name: 'Confidențialitate', path: '/confidentialitate' }]} />
  <section className="legal-page container"><Breadcrumbs items={[{ name: 'Confidențialitate' }]} /><h1>Politica de confidențialitate</h1><p className="legal-intro">Această pagină descrie funcționarea actuală a siteului. Datele operatorului și informațiile juridice trebuie completate de proprietarul afacerii înainte de publicare.</p><h2>Cine administrează siteul</h2><p>Numele comercial folosit în acest proiect este {business.name}. Identitatea juridică și datele operatorului urmează să fie confirmate.</p><h2>Date colectate prin site</h2><p>Formularul de contact pregătește mesajul în browser și deschide WhatsApp cu datele completate. Siteul nu stochează formularul sau mesajul pe server. Trimiterea se face numai după confirmarea ta în WhatsApp. Dacă alegi să apelezi sau să deschizi un alt serviciu extern, comunicarea se desfășoară prin furnizorul ales.</p><h2>Servicii externe</h2><p>Fonturile sunt încărcate de la Google Fonts. Pagina Contact include o hartă Google Maps încorporată, încărcată când ajungi la secțiunea respectivă. Dacă deschizi WhatsApp sau Google Maps, se aplică politicile serviciilor respective.</p><h2>Drepturile tale</h2><p>Poți solicita informații despre prelucrarea datelor prin datele de contact afișate pe pagina <Link to="/contact">Contact</Link>.</p><h2>Actualizări</h2><p>Politica trebuie revizuită când se adaugă analiză de trafic sau alte servicii care prelucrează date.</p></section>
</>; }

export function CookiesPage() { return <>
  <Seo title="Politica de cookies" description="Informații despre cookies și serviciile externe folosite de websiteul serviceului GSM din Botoșani." breadcrumbs={[{ name: 'Acasă', path: '/' }, { name: 'Cookies', path: '/cookies' }]} />
  <section className="legal-page container"><Breadcrumbs items={[{ name: 'Cookies' }]} /><h1>Politica de cookies</h1><p className="legal-intro">În versiunea actuală, siteul nu setează cookies proprii pentru analiză, publicitate sau preferințe.</p><h2>Funcționarea siteului</h2><p>Navigarea, formularul de contact și selectarea informațiilor despre preț funcționează în browser. Nu salvăm alegerile tale după închiderea paginii.</p><h2>Conținut extern</h2><p>Siteul solicită fonturi de la Google Fonts. Pagina Contact include o hartă Google Maps încorporată, care poate folosi tehnologii proprii Google. Dacă deschizi WhatsApp sau Google Maps, se aplică și politicile acelor servicii.</p><h2>Schimbări viitoare</h2><p>Dacă vor fi adăugate servicii care folosesc cookies opționale, această pagină și mecanismul de consimțământ vor fi actualizate înainte de activare.</p></section>
</>; }

export function NotFoundPage() { return <><Seo title="Pagina nu a fost găsită" description="Pagina căutată nu există. Revino la pagina principală sau explorează serviciile disponibile." /><section className="section not-found"><div className="container"><ShieldCheck size={44} strokeWidth={1.3} /><span className="eyebrow">Eroare 404</span><h1>Pagina nu a fost găsită.</h1><p>Adresa poate fi greșită sau pagina poate fi mutată. Poți continua de aici.</p><div className="action-row"><Link className="button button-blue" to="/">Înapoi acasă <ArrowUpRight size={19} /></Link><Link className="button button-outline" to="/reparatii">Vezi reparațiile</Link></div></div></section></>; }
