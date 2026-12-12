import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info, MessageCircle, TriangleAlert } from 'lucide-react';
import { brands } from '../data/brands';
import { prices } from '../data/prices';
import { services } from '../data/services';
import { whatsappHref } from '../config/business';
import { Breadcrumbs, CopyMessage, SectionHeading, Seo } from '../components/Shared';

export default function PricingPage() {
  const [brandChoice, setBrandChoice] = useState('');
  const [manualBrand, setManualBrand] = useState('');
  const [model, setModel] = useState('');
  const [serviceSlug, setServiceSlug] = useState('');
  const [otherProblem, setOtherProblem] = useState('');
  const isOtherProblem = serviceSlug === 'alta-problema';
  const brand = brandChoice === 'altul' ? manualBrand.trim() : brandChoice;
  const service = services.find(item => item.slug === serviceSlug);
  const matchingPrice = useMemo(
    () => prices.find(item => item.brand.toLocaleLowerCase('ro') === brand.toLocaleLowerCase('ro') && item.model.toLocaleLowerCase('ro') === model.trim().toLocaleLowerCase('ro') && item.serviceSlug === serviceSlug),
    [brand, model, serviceSlug]
  );
  const device = [brand, model.trim()].filter(Boolean).join(' ');
  const message = isOtherProblem
    ? `Bună ziua! Am o altă problemă cu telefonul${device ? ` ${device}` : ''}: ${otherProblem.trim()}`
    : `Bună ziua! Aș dori să aflu cât costă ${service?.name.toLowerCase() || 'repararea telefonului'} pentru un ${device}.`;
  const whatsapp = whatsappHref(message);

  return <>
    <Seo title="Prețuri reparații telefoane" description="Selectează marca, modelul și tipul de reparație. Vezi prețurile confirmate sau pregătește o solicitare de estimare." breadcrumbs={[{ name: 'Acasă', path: '/' }, { name: 'Prețuri', path: '/preturi' }]} />
    <section className="page-hero page-hero-light">
      <div className="container">
        <Breadcrumbs items={[{ name: 'Prețuri' }]} />
        <div className="page-hero-grid">
          <div><span className="eyebrow eyebrow-line">Prețuri · fără surprize</span><h1>Află cât poate costa reparația.</h1></div>
          <p>Alege dispozitivul și problema. Afișăm un preț doar dacă a fost confirmat pentru acel model.</p>
        </div>
      </div>
    </section>
    <section className="section price-finder-section">
      <div className="container price-finder-grid">
        <div>
          <SectionHeading eyebrow="Caută o estimare" title="Ce telefon ai?" lead="Completează cele trei informații de mai jos. Dacă prețul nu este publicat, poți pregăti un mesaj pentru atelier." />
          <div className="price-finder-note"><Info size={23} /><p>Prețul final se stabilește după verificarea dispozitivului și confirmarea piesei necesare.</p></div>
        </div>
        <div className="price-finder">
          <div className="form-grid">
            <label>Marca telefonului
              <select value={brandChoice} onChange={event => { setBrandChoice(event.target.value); setModel(''); }}>
                <option value="">Alege marca</option>
                {brands.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
                <option value="altul">Altă marcă</option>
              </select>
            </label>
            {brandChoice === 'altul' && <label>Scrie marca<input value={manualBrand} onChange={event => setManualBrand(event.target.value)} placeholder="De exemplu, marca telefonului" /></label>}
            <label>Modelul telefonului
              {brandChoice && brandChoice !== 'altul' && brands.find(item => item.name === brandChoice)?.models.length
                ? <select value={model} onChange={event => setModel(event.target.value)}><option value="">Alege modelul</option>{brands.find(item => item.name === brandChoice)?.models.map(item => <option key={item} value={item}>{item}</option>)}</select>
                : <input value={model} onChange={event => setModel(event.target.value)} placeholder="Scrie modelul, dacă îl știi" />}
            </label>
            <label>Tipul de reparație
              <select value={serviceSlug} onChange={event => setServiceSlug(event.target.value)}>
                <option value="">Alege reparația</option>
                {services.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                <option value="alta-problema">Am o altă problemă</option>
              </select>
            </label>
          </div>
          {service?.alert && <div className="service-safety-alert" role="note"><TriangleAlert size={24} aria-hidden="true" /><p>{service.alert}</p></div>}
          {isOtherProblem && <div className="other-problem-chat">
            <div className="chat-heading"><MessageCircle size={21} /><div><strong>Spune-ne ce se întâmplă</strong><span>Mesajul se va deschide în WhatsApp.</span></div></div>
            <p className="chat-hint">Descrie problema în cuvintele tale. Poți menționa când a apărut și ce ai observat.</p>
            <label htmlFor="other-problem-message">Mesajul tău</label>
            <textarea id="other-problem-message" value={otherProblem} onChange={event => setOtherProblem(event.target.value)} rows={5} placeholder="De exemplu: telefonul se închide singur și nu știu care este cauza..." />
            <div className="chat-actions">{whatsapp && otherProblem.trim()
              ? <a className="button button-blue" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Trimite pe WhatsApp</a>
              : <button className="button button-blue" type="button" disabled><MessageCircle size={19} /> Trimite pe WhatsApp</button>}
              <span>Nu trimitem și nu salvăm mesajul pe acest site.</span>
            </div>
          </div>}
          {!isOtherProblem && <div className="price-result" aria-live="polite">
            {brand && model.trim() && service ? <>
              <span className="small-overline">REZULTAT PENTRU {brand.toLocaleUpperCase('ro')} {model.trim().toLocaleUpperCase('ro')}</span>
              <h3>{service.name}</h3>
              {matchingPrice ? <><p className="result-price">{matchingPrice.amount}</p><p>Durată estimată: {matchingPrice.duration || 'după verificare'}</p></> : <>
                <p>Prețul pentru acest model nu este publicat încă. Cere o estimare înainte de vizită.</p>
                <div className="action-row">{whatsapp ? <a className="button button-blue" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Cere preț pe WhatsApp</a> : <CopyMessage message={message} />}</div>
              </>}
            </> : <p>Alege marca, modelul și reparația pentru a vedea informațiile disponibile.</p>}
          </div>}
        </div>
      </div>
    </section>
    <section className="section pricing-explain">
      <div className="container">
        <SectionHeading eyebrow="Cum stabilim costul" title="Mai întâi verificăm, apoi îți spunem prețul." />
        <div className="process-grid"><div><span>01</span><h3>Ne spui modelul</h3><p>Modelul exact ne ajută să verificăm piesele potrivite.</p></div><div><span>02</span><h3>Descrii problema</h3><p>Simptomele oferă un punct de pornire pentru diagnostic.</p></div><div><span>03</span><h3>Primești estimarea</h3><p>Confirmăm costul și discutăm intervenția înainte de lucru.</p></div></div>
        <Link className="text-link" to="/contact">Vezi opțiunile de contact <ArrowUpRight size={20} /></Link>
      </div>
    </section>
  </>;
}
