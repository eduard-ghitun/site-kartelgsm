import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { equipment } from '../data/equipment';
import { Breadcrumbs, ContactActions, GalleryCounter, PlaceholderImage, SectionHeading, Seo } from '../components/Shared';

export default function WorkshopPage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTrigger = useRef<number | null>(null);
  const closeLightbox = () => {
    setLightbox(null);
    window.requestAnimationFrame(() => { if (lastTrigger.current !== null) triggerRefs.current[lastTrigger.current]?.focus(); });
  };
  useEffect(() => {
    if (lightbox === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') setLightbox(current => current === null ? null : (current + equipment.length - 1) % equipment.length);
      if (event.key === 'ArrowRight') setLightbox(current => current === null ? null : (current + 1) % equipment.length);
      if (event.key === 'Tab') {
        const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('.lightbox button'));
        const first = buttons[0], last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previousOverflow; window.removeEventListener('keydown', onKey); };
  }, [lightbox]);
  return <>
    <Seo title="Atelierul nostru" description="Vezi fotografii reale din atelierul și magazinul GSM din Botoșani." breadcrumbs={[{ name: 'Acasă', path: '/' }, { name: 'Atelierul nostru', path: '/atelier' }]} />
    <section className="workshop-page-hero"><div className="container"><Breadcrumbs items={[{ name: 'Atelierul nostru' }]} /><span className="eyebrow eyebrow-line">Atelierul nostru</span><h1>Privim de aproape<br />fiecare detaliu.</h1><p>Descoperă atelierul și spațiul magazinului în fotografiile reale de mai jos.</p></div><div className="workshop-page-hero-image"><PlaceholderImage src={equipment[0].image} alt={equipment[0].alt} loading="eager" provisional={false} /></div></section>
    <section className="section workshop-story"><div className="container"><div className="story-intro"><span className="eyebrow">Spațiul de lucru</span><h2>Fiecare intervenție începe cu o verificare atentă.</h2><p>Îți arătăm câteva detalii din atelier și din magazin.</p></div>{equipment.slice(1).map((item, index) => <article className={`story-row ${index % 2 ? 'story-row-reverse' : ''}`} key={item.title}><button ref={element => { triggerRefs.current[index + 1] = element; }} className="story-image-button" type="button" onClick={() => { lastTrigger.current = index + 1; setLightbox(index + 1); }}><PlaceholderImage src={item.image} alt={item.alt} provisional={false} /><span><Maximize2 size={20} /> Mărește imaginea</span></button><div className="story-copy"><span className="small-overline">DETALIU {String(index + 2).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.description}</p><p>{item.benefit}</p>{item.details && <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}</div></article>)}</div></section>
    <section className="section workshop-bottom"><div className="container"><SectionHeading eyebrow="Mai departe" title="Ai o întrebare despre o reparație?" lead="Descrie-ne problema dispozitivului tău. Îți explicăm cum poate fi evaluat." /><ContactActions /><Link className="text-link" to="/reparatii">Explorează reparațiile <ArrowUpRight size={20} /></Link></div></section>
    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Imagine mărită din atelier" onMouseDown={event => { if (event.target === event.currentTarget) closeLightbox(); }}><div className="lightbox-inner"><div className="lightbox-top"><GalleryCounter current={lightbox} total={equipment.length} /><button ref={closeRef} type="button" onClick={closeLightbox} aria-label="Închide imaginea"><X size={26} /></button></div><img src={equipment[lightbox].image} alt={equipment[lightbox].alt} /><div className="lightbox-bottom"><p>{equipment[lightbox].title}</p><div><button type="button" aria-label="Imaginea anterioară" onClick={() => setLightbox((lightbox + equipment.length - 1) % equipment.length)}><ArrowLeft size={24} /></button><button type="button" aria-label="Imaginea următoare" onClick={() => setLightbox((lightbox + 1) % equipment.length)}><ArrowRight size={24} /></button></div></div></div></div>}
  </>;
}
