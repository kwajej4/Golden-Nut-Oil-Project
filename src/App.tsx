import { ArrowDown, ArrowRight, Check, HeartPulse, Leaf, MapPin, Menu, ShieldCheck, Sparkles, X } from 'lucide-react'
import { useState } from 'react'

const benefits = [
  { icon: HeartPulse, title: 'Heart friendly', detail: 'A thoughtful choice for everyday cooking.' },
  { icon: Sparkles, title: 'Rich in nutrition', detail: 'Made from wholesome, carefully selected groundnuts.' },
  { icon: Leaf, title: '100% natural', detail: 'Pure groundnut goodness in every bottle.' },
  { icon: ShieldCheck, title: 'Safe & pure', detail: 'Made with care for your family table.' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = window.location.pathname.replace(/\/$/, '') || '/'
  const currentPage = pathname === '/about' ? 'about' : pathname === '/services' ? 'services' : 'home'

  return (
    <>
      <div className="announcement"><span className="announcement-dot" /> Pure groundnut oil, made with care <span className="announcement-divider">·</span> Bidibidi Refugee Settlement</div>
      <header className="site-header">
        <a href="/" className="brand" aria-label="Golden Nut Oil home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><DropletMark /></span>
          <span className="brand-name">Golden Nut <span>Oil Project</span></span>
        </a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          <a className={currentPage === 'home' ? 'nav-active' : ''} aria-current={currentPage === 'home' ? 'page' : undefined} href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a className={currentPage === 'about' ? 'nav-active' : ''} aria-current={currentPage === 'about' ? 'page' : undefined} href="/about" onClick={() => setMenuOpen(false)}>About us</a>
          <a className={currentPage === 'services' ? 'nav-active' : ''} aria-current={currentPage === 'services' ? 'page' : undefined} href="/services" onClick={() => setMenuOpen(false)}>Services</a>
          <a className="nav-cta" href="https://wa.me/256786268869">Get in touch <ArrowRight size={16} /></a>
        </nav>
      </header>

      <main>
        {currentPage === 'about' ? <AboutPage /> : currentPage === 'services' ? <ServicesPage /> : <HomePage />}
      </main>

      <footer className="footer"><a href="/" className="brand footer-brand"><span className="brand-mark"><DropletMark /></span><span className="brand-name">Golden Nut <span>Oil Project</span></span></a><div className="footer-location"><MapPin size={16} /> Bidibidi Refugee Settlement</div><div className="footer-phones"><a href="tel:+256786268869">0786 268 869</a><span>·</span><a href="tel:+256791601469">0791 601 469</a></div><p>© {new Date().getFullYear()} Golden Nut Oil Project. Pure · Healthy · Affordable.</p></footer>
    </>
  )
}

function HomePage() {
  return <>
    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line" /> GOOD FOOD. BETTER HEALTH.</div>
        <h1>A little goodness<br />goes a <em>long way.</em></h1>
        <p className="hero-description">Bring the wholesome goodness of groundnuts to your kitchen with Golden Nut Oil — pure, healthy and made for everyday meals.</p>
        <div className="hero-actions"><a className="button button-primary" href="/services">Discover our services <ArrowRight size={17} /></a><a className="text-link" href="/about">Our story <ArrowDown size={15} /></a></div>
        <div className="hero-proof"><span className="proof-icon"><Check size={15} /></span> Made from groundnuts <span className="proof-separator">·</span> Made with care</div>
      </div>
      <div className="hero-art"><div className="image-frame"><img src="/golden-nut-oil.png" alt="Golden Nut Oil bottles made from groundnuts" /></div><div className="round-stamp"><span>PURE</span><span className="stamp-star">✳</span><span>GOODNESS</span><span className="stamp-star">✳</span><span>ALWAYS</span></div><div className="image-caption"><span className="caption-leaf"><Leaf size={17} /></span><span>From the groundnut<br />to your table.</span></div></div>
      <div className="hero-bottom-note"><span>01</span><span className="note-rule" /> A better kind of everyday</div>
    </section>
    <section className="goodness-section" id="goodness">
      <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> THE GOLDEN GOODNESS</div><h2>Simple ingredients.<br /><em>So much to love.</em></h2></div><p>We start with groundnuts and make cooking oil that feels right at home in your kitchen: natural, nourishing and ready for the recipes you love.</p></div>
      <BenefitGrid />
      <a className="text-link home-more-link" href="/services">Explore Golden Nut Oil <ArrowRight size={16} /></a>
    </section>
    <MissionSection />
    <VisionSection />
    <section className="home-story"><div className="eyebrow"><span className="eyebrow-line" /> A LOCAL STORY</div><h2>Good food starts with <em>good roots.</em></h2><p>Golden Nut Oil Project is rooted in Bidibidi Refugee Settlement, bringing pure and affordable groundnut cooking oil to the everyday table.</p><a className="button button-primary" href="/about">More about us <ArrowRight size={17} /></a></section>
  </>
}

function AboutPage() {
  return <>
    <section className="page-intro"><div className="eyebrow"><span className="eyebrow-line" /> ABOUT GOLDEN NUT</div><h1>Good food starts<br />with <em>good roots.</em></h1><p>Grounded in Bidibidi Refugee Settlement, Golden Nut Oil Project brings the goodness of groundnuts to kitchens and families.</p></section>
    <section className="story-section about-story">
      <div className="story-image"><img src="/golden-nut-oil.png" alt="Golden Nut Oil bottles alongside groundnuts" /><span className="story-image-label">GROWN FROM GOODNESS</span></div>
      <div className="story-copy"><div className="eyebrow"><span className="eyebrow-line" /> OUR STORY</div><h2>Pure, healthy<br />and <em>affordable.</em></h2><p>Golden Nut Oil Project brings the humble groundnut to the heart of the kitchen. Rooted in Bidibidi Refugee Settlement, we’re here to make pure, affordable cooking oil for families and communities.</p><p>From familiar ingredients to the meals that bring us together, we believe a little everyday goodness can make a big difference.</p><a href="/services" className="text-link story-link">See what we offer <ArrowRight size={16} /></a></div>
    </section>
    <section className="goodness-section about-values"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE BELIEVE</div><h2>Everyday goodness,<br /><em>made with care.</em></h2></div><p>Our promise is simple: groundnut cooking oil that is pure, healthy and affordable.</p></div><BenefitGrid /></section>
    <MissionSection />
    <VisionSection />
    <ContactBanner />
  </>
}

function ServicesPage() {
  return <>
    <section className="page-intro services-intro"><div className="eyebrow"><span className="eyebrow-line" /> OUR SERVICES</div><h1>Goodness for<br />your <em>everyday.</em></h1><p>Discover Golden Nut Oil, a pure groundnut cooking oil for the meals and moments that make a kitchen feel like home.</p><a className="button button-primary" href="https://wa.me/256786268869">Enquire on WhatsApp <ArrowRight size={17} /></a></section>
    <section className="service-list">
      <article className="service-card"><span className="service-number">01</span><span className="service-icon"><DropletMark /></span><div><div className="eyebrow"><span className="eyebrow-line" /> OUR GROUNDNUT OIL</div><h2>Pure oil for<br /><em>everyday cooking.</em></h2><p>Golden Nut Oil is made from groundnuts and brings natural goodness to your everyday cooking.</p></div><a className="text-link" href="https://wa.me/256786268869">Ask about our oil <ArrowRight size={16} /></a></article>
      <article className="service-card"><span className="service-number">02</span><span className="service-icon"><Leaf size={25} /></span><div><div className="eyebrow"><span className="eyebrow-line" /> A SIZE FOR YOUR KITCHEN</div><h2>Two handy<br /><em>bottle sizes.</em></h2><p>Choose between the large and small bottles shown on our product label. Contact us for details.</p></div><a className="text-link" href="https://wa.me/256786268869">Ask about sizes <ArrowRight size={16} /></a></article>
      <article className="service-card"><span className="service-number">03</span><span className="service-icon"><MapPin size={25} /></span><div><div className="eyebrow"><span className="eyebrow-line" /> FIND US</div><h2>Based in<br /><em>Bidibidi.</em></h2><p>Golden Nut Oil Project is based in Bidibidi Refugee Settlement. Get in touch to enquire about our oil.</p></div><a className="text-link" href="tel:+256786268869">Call 0786 268 869 <ArrowRight size={16} /></a></article>
    </section>
    <ContactBanner />
  </>
}

function BenefitGrid() {
  return <div className="benefit-grid">{benefits.map(({ icon: Icon, title, detail }, i) => <article className="benefit-card" key={title}><span className="benefit-number">0{i + 1}</span><span className="benefit-icon"><Icon size={23} strokeWidth={1.7} /></span><h3>{title}</h3><p>{detail}</p></article>)}</div>
}

function ContactBanner() {
  return <section className="contact-section" id="contact"><div className="contact-leaf"><Leaf size={31} /></div><div><div className="eyebrow"><span className="eyebrow-line" /> COME SAY HELLO</div><h2>Let’s bring a little<br /><em>golden goodness</em> to your kitchen.</h2><p>Find Golden Nut Oil in Bidibidi Refugee Settlement or get in touch to learn more.</p></div><a className="button button-primary contact-button" href="https://wa.me/256786268869">Chat with us <ArrowRight size={17} /></a></section>
}

function MissionSection() {
  return <section className="mission-section"><div className="mission-copy"><div className="eyebrow"><span className="eyebrow-line" /> OUR MISSION</div><h2>Local groundnuts.<br /><em>Goodness for all.</em></h2><p>Our mission is to produce quality, affordable peanut cooking oil from locally sourced groundnuts in Bidibidi Refugee Settlement. We aim to make cooking oil more accessible through hygienic processing, while supporting local farmers, creating employment and adding value to groundnuts.</p><a className="mission-link" href="/about">More about our project <ArrowRight size={16} /></a></div><div className="mission-points"><div><span>01</span><p>Quality, affordable cooking oil</p></div><div><span>02</span><p>Locally sourced groundnuts</p></div><div><span>03</span><p>Value and opportunity in the community</p></div></div></section>
}

function VisionSection() {
  return <section className="vision-section"><div className="vision-mark"><Leaf size={28} /></div><div className="vision-copy"><div className="eyebrow"><span className="eyebrow-line" /> OUR VISION</div><h2>A thriving future,<br /><em>grown right here.</em></h2><p>We envision a thriving local groundnut industry in Bidibidi, where households can access affordable quality cooking oil and local farmers and community members share in lasting opportunities.</p></div><div className="vision-note"><span>OUR HOPE FOR BIDIBIDI</span><strong>Good food.<br />Local livelihoods.<br />A sustainable business.</strong></div></section>
}

function DropletMark() {
  return <svg viewBox="0 0 32 38" aria-hidden="true"><path d="M16 1.8C13 8.2 4.5 17.4 4.5 24.1a11.5 11.5 0 0 0 23 0C27.5 17.4 19 8.2 16 1.8Z" fill="currentColor"/><path d="M10.1 24.2c.2 3.7 2.4 5.9 5.7 6.5" fill="none" stroke="#f8f6ee" strokeWidth="2" strokeLinecap="round"/></svg>
}

export default App
