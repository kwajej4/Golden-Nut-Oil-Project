import { useEffect, useState } from 'react'
import { Menu, X, MapPin, Phone, Mail, Facebook, Instagram, Youtube, ArrowUpRight, Leaf, HeartPulse, ShieldCheck, Truck, Handshake, ChevronDown } from 'lucide-react'

const links = [
  { label: 'About us', page: 'about' },
  { label: 'Our products', page: 'products' },
  { label: 'Benefits', page: 'benefits' },
  { label: 'Our purpose', page: 'purpose' },
  { label: 'Questions', page: 'questions' },
  { label: 'Contact', page: 'contact' },
] as const

type Page = 'home' | (typeof links)[number]['page']

function currentPage(): Page {
  const page = window.location.hash.replace(/^#\/?/, '')
  return links.some((item) => item.page === page) ? page as Page : 'home'
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [page, setPage] = useState<Page>(currentPage)

  useEffect(() => {
    const updatePage = () => {
      setPage(currentPage())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  const faqs = [
    ['Where is Golden Nut Oil Project based?', 'We are based in Bidibidi Refugee Settlement in Uganda.'],
    ['Who can buy our groundnut oil?', 'Our oil is made for households, restaurants and food vendors. Get in touch to ask about availability and supply.'],
    ['How can I place an order?', 'Call or WhatsApp us on 0786268869 or 0791601469 and we will help you with your order.'],
  ]

  return <>
    <div className="topbar"><div className="container topbar-inner">
      <a href="#/contact"><MapPin size={16} />Bidibidi Refugee Settlement, Uganda</a>
      <span className="top-divider" />
      <a href="tel:+256786268869"><Phone size={16} />0786268869, 0791601469</a>
      <span className="top-divider" />
      <a href="mailto:goldennutoil@gmail.com"><Mail size={17} />goldennutoil@gmail.com</a>
      <div className="socials"><a aria-label="Facebook" href="#/contact"><Facebook /></a><a aria-label="Instagram" href="#/contact"><Instagram /></a><a aria-label="YouTube" href="#/contact"><Youtube /></a></div>
    </div></div>

    <header className="header"><div className="container header-inner">
      <a className="brand" href="#/" aria-label="Golden Nut Oil Project home"><span className="brand-mark"><Leaf /></span><span><strong>Golden Nut</strong><b>Oil Project</b><small>Pure · Healthy · Affordable</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        {links.map(({ label, page: target }) => <a className={page === target ? 'active' : ''} key={target} href={`#/${target}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#/contact" onClick={() => setMenuOpen(false)}>Get in touch <ArrowUpRight size={15} /></a>
      </nav>
    </div></header>

    <main>
      {page === 'home' && <>
        <section className="hero" aria-label="Golden Nut Oil Project, premium groundnut cooking oil">
          <div className="hero-image" role="img" aria-label="Golden Nut Oil Project homepage artwork showing groundnut oil, groundnuts and product bottles" />
          <a className="hero-hotspot" href="#/products" aria-label="Explore our groundnut oil">Explore our oil <ArrowUpRight size={16} /></a>
        </section>
        <section className="trust-strip" aria-label="Our commitments"><div className="container trust-inner">
          <div><Truck /><span><b>Reliable supply</b><small>Here when you need us</small></span></div>
          <div><Handshake /><span><b>Supporting farmers</b><small>Growing together locally</small></span></div>
          <div><ShieldCheck /><span><b>Quality you can trust</b><small>Pure groundnut goodness</small></span></div>
        </div></section>
        <section className="home-welcome section"><div className="container home-welcome-inner">
          <div><span className="eyebrow"><Leaf size={15} /> Made in Bidibidi</span><h1>Good food.<br /><em>Better futures.</em></h1><p>Pure, nutritious and affordable groundnut cooking oil for households, restaurants and food vendors. Learn about our project and the people behind every drop.</p><a className="text-link" href="#/about">Meet Golden Nut Oil Project <ArrowUpRight size={16} /></a></div>
          <div className="home-page-links"><a href="#/products"><span>01</span><strong>Explore our oil</strong><ArrowUpRight /></a><a href="#/benefits"><span>02</span><strong>Discover the benefits</strong><ArrowUpRight /></a><a href="#/purpose"><span>03</span><strong>Our purpose</strong><ArrowUpRight /></a></div>
        </div></section>
      </>}

      {page === 'about' && <section className="mission section"><div className="container mission-grid">
        <div className="mission-copy"><span className="eyebrow"><Leaf size={15} /> Rooted in Bidibidi</span><h1>Good food.<br /><em>Better futures.</em></h1><p>Golden Nut Oil Project is a small business in Bidibidi Refugee Settlement, Uganda. We produce and sell high-quality groundnut cooking oil for households, restaurants and food vendors.</p><p>Our mission is to provide affordable, nutritious and quality cooking oil while creating employment opportunities. We’re working toward becoming a trusted groundnut oil producer in our local market.</p><a className="text-link" href="#/contact">Get in touch <ArrowUpRight size={16} /></a></div>
        <div className="mission-card"><div className="mission-card-art"><span className="sun" /><span className="peanut">🥜</span><Leaf className="card-leaf" /></div><div className="mission-card-caption"><span>Our story</span><strong>Pure oil. Local opportunity.</strong><p>Quality cooking oil, made with care and rooted in community.</p></div></div>
      </div></section>}

      {page === 'products' && <section className="product section"><div className="container product-panel"><div><span className="eyebrow">From our home to your kitchen</span><h1>A little goodness<br />goes a long way.</h1><p>Our main product is pure groundnut cooking oil for households, restaurants and food vendors. Ask us about current availability and supply.</p><a className="button button-gold" href="https://wa.me/256786268869?text=Hello%2C%20I%27d%20like%20to%20ask%20about%20Golden%20Nut%20groundnut%20oil." target="_blank" rel="noreferrer">Ask about our oil <ArrowUpRight size={17} /></a></div><div className="product-art"><span className="product-glow" /><div className="oil-bottle"><span className="bottle-cap" /><span className="bottle-neck" /><div className="bottle-body"><div className="bottle-label"><Leaf /><b>Golden Nut</b><strong>Oil Project</strong><small>Pure · Healthy · Affordable</small></div></div></div><span className="peanut peanut-one">🥜</span><span className="peanut peanut-two">🥜</span></div></div></section>}

      {page === 'benefits' && <section className="values section"><div className="container"><div className="section-heading"><span className="eyebrow">The good in every drop</span><h1>Made for everyday goodness</h1><p>A dependable kitchen staple with quality and care at its heart.</p></div><div className="value-grid">
        <article><div className="value-icon"><HeartPulse /></div><h2>Naturally nourishing</h2><p>Groundnut oil brings rich, satisfying flavor to the meals you love.</p></article>
        <article><div className="value-icon"><Leaf /></div><h2>Pure groundnut oil</h2><p>Our focus is simple: quality cooking oil made from groundnuts.</p></article>
        <article><div className="value-icon"><ShieldCheck /></div><h2>Quality you can trust</h2><p>We’re committed to providing reliable, wholesome oil for your kitchen.</p></article>
      </div></div></section>}

      {page === 'purpose' && <section className="process section"><div className="container process-inner"><div className="section-heading"><span className="eyebrow">Rooted in community</span><h1>Local roots. Shared growth.</h1><p>Our vision is to become a trusted, leading groundnut oil producer in the local market.</p></div><div className="process-steps"><article><span>01</span><div><h2>Grounded in Bidibidi</h2><p>A local business built around the needs and strengths of our community.</p></div></article><article><span>02</span><div><h2>Made with purpose</h2><p>We focus on pure, nutritious and affordable groundnut cooking oil.</p></div></article><article><span>03</span><div><h2>Opportunity for all</h2><p>Every step forward helps create employment opportunities for local people.</p></div></article></div></div></section>}

      {page === 'questions' && <section className="faq section"><div className="container faq-grid"><div><span className="eyebrow">A few good questions</span><h1>Good to know.</h1><p>Have another question? We’d be happy to hear from you.</p><a className="text-link" href="#/contact">Talk to our team <ArrowUpRight size={16} /></a></div><div className="faq-list">{faqs.map(([q, a], i) => <article className={openFaq === i ? 'faq-item active' : 'faq-item'} key={q}><button onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}><span>{q}</span><ChevronDown size={18} /></button>{openFaq === i && <p>{a}</p>}</article>)}</div></div></section>}

      {page === 'contact' && <section className="contact section contact-page"><div className="container contact-panel"><div><span className="eyebrow">We’re right here in Bidibidi</span><h1>Let’s bring good<br />food to your table.</h1><p>For orders, supply questions or a friendly hello, get in touch with our team.</p></div><div className="contact-actions"><a className="button button-light" href="https://wa.me/256786268869" target="_blank" rel="noreferrer"><Phone size={17} /> Call or WhatsApp</a><a className="contact-email" href="mailto:goldennutoil@gmail.com"><Mail size={17} /> goldennutoil@gmail.com</a><span>0786268869 · 0791601469</span></div><div className="contact-decor"><Leaf /><Leaf /></div></div></section>}
    </main>

    <footer className="footer"><div className="container footer-top"><a className="brand brand-footer" href="#/"><span className="brand-mark"><Leaf /></span><span><strong>Golden Nut</strong><b>Oil Project</b><small>Pure · Healthy · Affordable</small></span></a><p>Good food, better health, brighter futures.</p><div className="footer-social"><a aria-label="Facebook" href="#/contact"><Facebook /></a><a aria-label="Instagram" href="#/contact"><Instagram /></a><a aria-label="YouTube" href="#/contact"><Youtube /></a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Golden Nut Oil Project</span><span>Bidibidi Refugee Settlement, Uganda</span><a href="#/contact">Contact us <ArrowUpRight size={14} /></a></div></footer>
  </>
}

export default App
