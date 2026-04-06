import React, { useState, useEffect, useRef } from 'react';
import {
  Code2, Palette, Smartphone, PenTool, Zap, Star, Award, DollarSign,
  Mail, Phone, Linkedin, Github, Instagram, Send, Menu, X, ExternalLink
} from 'lucide-react';

/* ── Utility: useInView hook for scroll animations ─────────────────── */
function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.15, ...options });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return width;
}

const sectionPadding = (width) => width < 768 ? '60px 18px' : width < 1024 ? '80px 5%' : '96px 5%';

/* ── DATA ───────────────────────────────────────────────────────────── */
const NAV_LINKS = ['Home', 'About', 'Services', 'Portfolio', 'Contact'];

const SERVICES = [
  { icon: Code2,    title: 'Website Development', desc: 'Building responsive, modern websites with cutting-edge technologies and pixel-perfect designs.' },
  { icon: Palette,  title: 'UI/UX Design',         desc: 'Crafting intuitive user interfaces and seamless user experiences that delight and engage.' },
  { icon: Smartphone, title: 'App Design',         desc: 'Designing beautiful mobile applications with user-centric approach and modern aesthetics.' },
  { icon: PenTool,  title: 'Graphic Design',        desc: 'Creating stunning visual content, branding materials, and digital assets for your business.' },
];

const WHY = [
  { icon: Star,       title: 'Modern Design',      desc: 'Contemporary aesthetics with attention to latest design trends and user preferences.' },
  { icon: Zap,        title: 'Fast Delivery',       desc: 'Efficient workflow and timely project completion without compromising quality.' },
  { icon: Award,      title: 'Professional Work',   desc: 'High-quality deliverables with meticulous attention to detail and best practices.' },
  { icon: DollarSign, title: 'Affordable Pricing',  desc: 'Competitive rates and flexible packages tailored to your budget and requirements.' },
];

const PROJECTS = [
  {
    title: 'E-Commerce Platform',
    tags: ['UI/UX', 'Web Dev', 'E-Commerce'],
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    overlay: false,
  },
  {
    title: 'Mobile Banking App',
    tags: ['UI/UX', 'Mobile', 'FinTech'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    overlay: false,
  },
  {
    title: 'Restaurant Website',
    tags: ['Web Design', 'Branding', 'UI/UX'],
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80',
    overlay: false,
  },
  {
    title: 'Fitness Tracking App',
    tags: ['Mobile', 'UI/UX', 'Health'],
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    overlay: true,
    overlayText: 'App Design — Health and fitness application with workout tracking and progress monitoring.',
  },
  {
    title: 'Real Estate Portal',
    tags: ['UI/UX', 'Web Dev', 'Real Estate'],
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
    overlay: false,
  },
  {
    title: 'Brand Identity',
    tags: ['Branding', 'Graphic Design'],
    img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',
    overlay: false,
  },
];

/* ── STYLES (JS objects) ────────────────────────────────────────────── */
const S = {
  /* Nav */
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 5%', height: 64,
    background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(0,0,0,0.06)',
    transition: 'box-shadow 0.3s',
  },
  logo: { fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#0a0a0a', textDecoration: 'none' },
  navLinks: { display: 'flex', gap: 36, listStyle: 'none' },
  navLink: { fontSize: 14, fontWeight: 400, color: '#555', cursor: 'pointer', transition: 'color 0.2s', textDecoration: 'none' },
  hireBtn: {
    background: '#0a0a0a', color: '#fff', border: 'none',
    padding: '10px 22px', borderRadius: 8, fontSize: 14, fontWeight: 500,
    cursor: 'pointer', transition: 'opacity 0.2s',
  },

  /* Hero */
  hero: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', position: 'relative', overflow: 'hidden',
    background: '#fafafa', paddingTop: 64,
  },
  blob: {
    position: 'absolute', borderRadius: '50%',
    background: 'rgba(0,0,0,0.06)', animation: 'blobMove 8s ease-in-out infinite',
  },
  heroName: { fontFamily: 'var(--font-display)', fontSize: 'clamp(52px,10vw,100px)', fontWeight: 900, lineHeight: 1.0, letterSpacing: '-2px' },
  heroRole: { fontSize: 18, fontWeight: 400, color: '#555', marginTop: 16, marginBottom: 8 },
  heroSub: { fontSize: 15, color: '#888', marginBottom: 36 },

  /* Section */
  section: { padding: '96px 5%' },
  sectionTitle: { fontFamily: 'var(--font-display)', fontSize: 'clamp(36px,5vw,52px)', fontWeight: 700, textAlign: 'center', marginBottom: 12 },
  sectionLine: { width: 48, height: 3, background: '#0a0a0a', margin: '0 auto 16px' },
  sectionSub: { textAlign: 'center', color: '#666', fontSize: 15, maxWidth: 540, margin: '0 auto 56px' },

  /* Cards */
  grid2: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 },
  card: {
    background: '#fff', border: '1px solid #ebebeb', borderRadius: 16,
    padding: '32px 28px', transition: 'transform 0.25s, box-shadow 0.25s', cursor: 'default',
  },
  cardIconWrap: { width: 52, height: 52, borderRadius: 12, background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  cardIconWrapDark: { width: 52, height: 52, borderRadius: 12, background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  cardTitle: { fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 10 },
  cardDesc: { fontSize: 14, color: '#666', lineHeight: 1.7 },

  /* About */
aboutGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 40, alignItems: 'center', maxWidth: 960, margin: '0 auto' },  aboutImg: { width: '100%', aspectRatio: '4/5', objectFit: 'cover', borderRadius: 20, display: 'block' },
  aboutTitle: { fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,48px)', fontWeight: 700, marginBottom: 16 },
  aboutText: { fontSize: 15, color: '#444', lineHeight: 1.85 },

  /* Portfolio */
  portfolioGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 },
  projCard: { borderRadius: 16, overflow: 'hidden', border: '1px solid #ebebeb', background: '#fff', cursor: 'pointer', transition: 'transform 0.25s, box-shadow 0.25s' },
  projImg: { width: '100%', height: 220, objectFit: 'cover', display: 'block' },
  projBody: { padding: '20px 22px' },
  projTitle: { fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 10 },
  tag: { display: 'inline-block', fontSize: 12, padding: '3px 10px', borderRadius: 20, border: '1px solid #ddd', marginRight: 6, marginBottom: 4, color: '#555' },

  /* Contact */
contactGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, maxWidth: 900, margin: '0 auto', alignItems: 'start' },
  contactCard: { background: '#fff', border: '1px solid #ebebeb', borderRadius: 16, padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 },
  contactIconWrap: { width: 48, height: 48, borderRadius: '50%', background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  inputStyle: { width: '100%', border: '1px solid #e0e0e0', borderRadius: 10, padding: '13px 16px', fontSize: 14, fontFamily: 'var(--font-body)', outline: 'none', marginBottom: 14, transition: 'border-color 0.2s' },
  sendBtn: { width: '100%', background: '#0a0a0a', color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontSize: 15, fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'opacity 0.2s' },

  /* Footer */
  footer: { background: '#0a0a0a', color: '#fff', padding: '48px 5% 28px' },
  footerGrid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 40, marginBottom: 40 },
  footerLogo: { fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, marginBottom: 10 },
  footerSub: { fontSize: 13, color: '#888', lineHeight: 1.7, maxWidth: 220 },
  footerTitle: { fontSize: 15, fontWeight: 500, marginBottom: 16 },
  footerLink: { fontSize: 13, color: '#888', display: 'block', marginBottom: 8, cursor: 'pointer', transition: 'color 0.2s' },
  socialRow: { display: 'flex', gap: 12, marginTop: 12 },
  socialBtn: { width: 38, height: 38, borderRadius: '50%', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'border-color 0.2s, background 0.2s' },
  footerBottom: { borderTop: '1px solid #1e1e1e', paddingTop: 24, textAlign: 'center', fontSize: 13, color: '#555' },

  /* Misc */
  btn: { background: '#0a0a0a', color: '#fff', border: 'none', padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 500, cursor: 'pointer', transition: 'opacity 0.2s' },
};

/* ── COMPONENTS ─────────────────────────────────────────────────────── */

function Navbar({ active, setActive }) {
  const width = useWindowWidth();
  const isMobile = width < 768;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <nav style={{ ...S.nav, boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none' }}>
      <a href="#home" style={S.logo} onClick={() => scrollTo('home')}>Pranav.</a>

      {/* Desktop links */}
      <ul style={{ ...S.navLinks, display: isMobile ? 'none' : 'flex' }}>
        {NAV_LINKS.map(l => (
          <li key={l}>
            <span
              onClick={() => scrollTo(l)}
              style={{ ...S.navLink, color: active === l ? '#0a0a0a' : '#666', fontWeight: active === l ? 500 : 400 }}
            >{l}</span>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button style={S.hireBtn} onClick={() => scrollTo('Contact')}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}>
          Hire Me
        </button>
        {/* Hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ position: 'absolute', top: 64, left: 0, right: 0, background: '#fff', borderBottom: '1px solid #eee', padding: '16px 5%', zIndex: 200 }}>
          {NAV_LINKS.map(l => (
            <div key={l} onClick={() => scrollTo(l)}
              style={{ padding: '12px 0', fontSize: 16, fontWeight: active === l ? 600 : 400, borderBottom: '1px solid #f0f0f0', cursor: 'pointer' }}>
              {l}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

function AnimSection({ children, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)', transition: 'opacity 0.7s ease, transform 0.7s ease', ...style }}>
      {children}
    </div>
  );
}

function HeroSection() {
  return (
    <section id="home" style={S.hero}>
      {/* Blobs */}
      {[
        { w: 340, h: 340, top: '8%', left: '2%', delay: '0s' },
        { w: 260, h: 260, top: '55%', left: '-4%', delay: '2s' },
        { w: 420, h: 420, top: '10%', right: '-6%', delay: '1s' },
        { w: 200, h: 200, bottom: '8%', right: '8%', delay: '3s' },
        { w: 180, h: 180, bottom: '20%', left: '30%', delay: '1.5s' },
      ].map((b, i) => (
        <div key={i} style={{ ...S.blob, width: b.w, height: b.h, top: b.top, left: b.left, right: b.right, bottom: b.bottom, animationDelay: b.delay }} />
      ))}

      <div style={{ position: 'relative', zIndex: 2, animation: 'fadeUp 0.9s ease both' }}>
        <h1 style={S.heroName}>
          Pranav<br />Bhardwaj
        </h1>
        <p style={S.heroRole}>UI/UX Designer &amp; Website Developer</p>
        <p style={S.heroSub}>I design modern websites, apps, and digital experiences</p>
        <button style={S.btn}
          onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
          onMouseEnter={e => e.target.style.opacity = '0.8'}
          onMouseLeave={e => e.target.style.opacity = '1'}>
          Hire Me
        </button>
      </div>
    </section>
  );
}

function AboutSection() {
  const width = useWindowWidth();
  const [ref, inView] = useInView();
  return (
    <section id="about" style={{ ...S.section, padding: sectionPadding(width), background: '#fff' }}>
      <div ref={ref} style={{ ...S.aboutGrid, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(32px)', transition: 'all 0.8s ease' }}>
        <div style={{ position: 'relative' }}>
          <img
            src="/pranav.jpg"
            alt="Pranav Bhardwaj"
            style={S.aboutImg}
          />
          <div style={{ position: 'absolute', bottom: 20, right: width < 768 ? 10 : -20, background: '#0a0a0a', color: '#fff', borderRadius: 14, padding: '14px 20px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 900 }}>1+</div>
            <div style={{ fontSize: 11, color: '#aaa', marginTop: 2 }}>Year Experience</div>
          </div>
        </div>
        <div>
          <h2 style={{ ...S.aboutTitle }}>About Me</h2>
          <div style={{ width: 48, height: 3, background: '#0a0a0a', marginBottom: 24 }} />
          <p style={S.aboutText}>
            I'm Pranav Bhardwaj, a passionate UI/UX designer and developer with a keen eye for detail and a love for creating beautiful, user-friendly digital experiences. With expertise in modern design tools and development technologies, I bring ideas to life through thoughtful design and clean code.
          </p>
          <p style={{ ...S.aboutText, marginTop: 16 }}>
            My approach combines aesthetic elegance with functional simplicity, ensuring every project not only looks stunning but delivers exceptional user experience. I specialize in Figma, Adobe XD, React, and modern web technologies — including AI-powered design tools.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 32 }}>
            {[['10+', 'Projects Done'], ['3+', 'Happy Clients'], ['1+', 'Years Exp']].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 900 }}>{n}</div>
                <div style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const width = useWindowWidth();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="services" style={{ ...S.section, padding: sectionPadding(width), background: '#fafafa' }}>
      <AnimSection>
        <h2 style={S.sectionTitle}>Services</h2>
        <div style={S.sectionLine} />
        <p style={S.sectionSub}>Comprehensive design and development solutions tailored to bring your vision to life</p>
      </AnimSection>
      <AnimSection>
        <div style={S.grid2}>
          {SERVICES.map((sv, i) => {
            const Icon = sv.icon;
            const isHov = hovered === i;
            return (
              <div key={i} style={{ ...S.card, transform: isHov ? 'translateY(-6px)' : 'none', boxShadow: isHov ? '0 16px 40px rgba(0,0,0,0.1)' : 'none', border: isHov ? '1px solid #0a0a0a' : '1px solid #ebebeb' }}
                onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                <div style={isHov ? S.cardIconWrapDark : S.cardIconWrap}>
                  <Icon size={22} color={isHov ? '#fff' : '#0a0a0a'} />
                </div>
                <h3 style={S.cardTitle}>{sv.title}</h3>
                <p style={S.cardDesc}>{sv.desc}</p>
              </div>
            );
          })}
        </div>
      </AnimSection>
    </section>
  );
}

function WhySection() {
  const width = useWindowWidth();
  const [hovered, setHovered] = useState(null);
  return (
    <section style={{ ...S.section, padding: sectionPadding(width), background: '#fff' }}>
      <AnimSection>
        <h2 style={S.sectionTitle}>Why Choose Me</h2>
        <div style={S.sectionLine} />
        <p style={S.sectionSub}>What sets my work apart and makes me your ideal design partner</p>
      </AnimSection>
      <AnimSection>
        <div style={S.grid2}>
          {WHY.map((w, i) => {
            const Icon = w.icon;
            const isHov = hovered === i;
            return (
              <div key={i} style={{ ...S.card, transform: isHov ? 'translateY(-6px)' : 'none', boxShadow: isHov ? '0 16px 40px rgba(0,0,0,0.1)' : 'none', border: isHov ? '1px solid #0a0a0a' : '1px solid #ebebeb', textAlign: 'center' }}
                onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                <div style={{ ...S.cardIconWrap, margin: '0 auto 20px', background: isHov ? '#0a0a0a' : '#f0f0f0' }}>
                  <Icon size={22} color={isHov ? '#fff' : '#0a0a0a'} />
                </div>
                <h3 style={S.cardTitle}>{w.title}</h3>
                <p style={S.cardDesc}>{w.desc}</p>
              </div>
            );
          })}
        </div>
      </AnimSection>
    </section>
  );
}

function PortfolioSection() {
  const width = useWindowWidth();
  const [hovered, setHovered] = useState(null);
  return (
    <section id="portfolio" style={{ ...S.section, padding: sectionPadding(width), background: '#fafafa' }}>
      <AnimSection>
        <h2 style={S.sectionTitle}>Portfolio</h2>
        <div style={S.sectionLine} />
        <p style={S.sectionSub}>A showcase of my recent projects and creative work</p>
      </AnimSection>
      <AnimSection>
        <div style={S.portfolioGrid}>
          {PROJECTS.map((p, i) => {
            const isHov = hovered === i;
            return (
              <div key={i} style={{ ...S.projCard, transform: isHov ? 'translateY(-6px)' : 'none', boxShadow: isHov ? '0 20px 48px rgba(0,0,0,0.12)' : 'none' }}
                onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
                <div style={{ position: 'relative' }}>
                  <img src={p.img} alt={p.title} style={S.projImg} />
                  {p.overlay && (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '20px 18px' }}>
                      <div style={{ fontSize: 13, color: '#ccc', marginBottom: 4 }}>App Design</div>
                      <div style={{ fontSize: 13, color: '#eee', lineHeight: 1.5 }}>{p.overlayText?.replace('App Design — ', '')}</div>
                    </div>
                  )}
                </div>
                <div style={S.projBody}>
                  <h3 style={S.projTitle}>{p.title}</h3>
                  <div>{p.tags.map(t => <span key={t} style={S.tag}>{t}</span>)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </AnimSection>
    </section>
  );
}

function ContactSection() {
  const width = useWindowWidth();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  const inputStyle = (name) => ({
    ...S.inputStyle,
    borderColor: focused === name ? '#0a0a0a' : '#e0e0e0',
    boxShadow: focused === name ? '0 0 0 3px rgba(0,0,0,0.06)' : 'none',
  });

  return (
    <section id="contact" style={{ ...S.section, padding: sectionPadding(width), background: '#fff' }}>
      <AnimSection>
        <h2 style={S.sectionTitle}>Get In Touch</h2>
        <div style={S.sectionLine} />
        <p style={S.sectionSub}>Have a project in mind? Let's work together to create something amazing</p>
      </AnimSection>
      <AnimSection>
        <div style={{ ...S.contactGrid, gridTemplateColumns: width < 768 ? '1fr' : S.contactGrid.gridTemplateColumns }}>
          {/* Left */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 24 }}>Contact Information</h3>
            {[
              { icon: Phone, label: 'Phone', value: '+91 9457909764' },
              { icon: Mail,  label: 'Email', value: 'pranavbhardwaj688@gmail.com' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={S.contactCard}>
                <div style={S.contactIconWrap}><Icon size={20} color="#fff" /></div>
                <div>
                  <div style={{ fontSize: 12, color: '#888', marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Right — Form */}
          <form onSubmit={submit}>
            {[
              { name: 'name',    placeholder: 'Your Name',    type: 'text' },
              { name: 'email',   placeholder: 'Your Email',   type: 'email' },
            ].map(f => (
              <input key={f.name} name={f.name} type={f.type} placeholder={f.placeholder}
                value={form[f.name]} onChange={handle}
                onFocus={() => setFocused(f.name)} onBlur={() => setFocused(null)}
                style={inputStyle(f.name)} />
            ))}
            <textarea name="message" placeholder="Tell me about your project..." rows={6}
              value={form.message} onChange={handle}
              onFocus={() => setFocused('message')} onBlur={() => setFocused(null)}
              style={{ ...inputStyle('message'), resize: 'vertical', minHeight: 130 }} />
            <button type="submit" style={S.sendBtn}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
              <Send size={16} />
              {sent ? 'Message Sent!' : 'Send Message'}
            </button>
            {sent && <p style={{ textAlign: 'center', color: 'green', marginTop: 12, fontSize: 14 }}>Thanks! I'll get back to you soon.</p>}
          </form>
        </div>
      </AnimSection>
    </section>
  );
}

function Footer({ setActive }) {
  const width = useWindowWidth();
  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <footer style={S.footer}>
      <div style={{ ...S.footerGrid, gridTemplateColumns: width < 768 ? '1fr' : S.footerGrid.gridTemplateColumns }}>
        <div>
          <div style={S.footerLogo}>Pranav.</div>
          <p style={S.footerSub}>UI/UX Designer &amp; Developer crafting beautiful digital experiences</p>
          <div style={S.socialRow}>
            {[
              { icon: Linkedin,  href: 'https://linkedin.com/in/pranavbhardwaj44' },
              { icon: Github,    href: 'https://behance.net/pranavbhardwaj13' },
              { icon: Instagram, href: 'https://instagram.com' },
            ].map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer"
                style={{ ...S.socialBtn, color: '#888' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.background = '#1e1e1e'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.background = 'transparent'; }}>
                <Icon size={16} color="#888" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div style={S.footerTitle}>Contact</div>
          <a href="tel:+919457909764" style={{ ...S.footerLink, textDecoration: 'none' }}>+91 9457909764</a>
          <a href="mailto:pranavbhardwaj688@gmail.com" style={{ ...S.footerLink, textDecoration: 'none' }}>pranavbhardwaj688@gmail.com</a>
        </div>
        <div>
          <div style={S.footerTitle}>Follow Me</div>
          {[
            { label: 'LinkedIn',  href: 'https://linkedin.com/in/pranavbhardwaj44' },
            { label: 'Behance',   href: 'https://behance.net/pranavbhardwaj13' },
            { label: 'Instagram', href: '#' },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              style={{ ...S.footerLink, textDecoration: 'none' }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = '#888'}>
              {label}
            </a>
          ))}
        </div>
      </div>
      <div style={S.footerBottom}>© 2026 Pranav Bhardwaj. All rights reserved.</div>
    </footer>
  );
}

/* ── APP ────────────────────────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState('Home');

  // Track active section on scroll
  useEffect(() => {
    const sections = NAV_LINKS.map(n => ({ id: n.toLowerCase(), name: n }));
    const fn = () => {
      const scrollY = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollY) { setActive(sections[i].name); break; }
      }
    };
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <Navbar active={active} setActive={setActive} />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhySection />
      <PortfolioSection />
      <ContactSection />
      <Footer setActive={setActive} />
    </>
  );
}
