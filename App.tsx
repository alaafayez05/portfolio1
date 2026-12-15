import { useEffect, useRef, useState } from 'react';
import { projects, portrait } from './assets';

/* ------------------------------------------------------------------ */
/*  Project metadata (descriptions layered over the generated assets) */
/* ------------------------------------------------------------------ */
const meta = {
  'glow-up-season':    { tag: 'Beauty / Social Media',    desc: 'A 9-post social campaign for a beauty salon — service offers, seasonal glow routines and booking prompts built as one visual system.', challenge: 'A busy salon needed to fill its calendar, but posts felt like one-off images.', solution: 'Nine connected pieces — offers, routines and booking prompts on one grid.', results: 'One clear story across feeds, stories and ads, reusable every season.' },
  'wear-the-moment':   { tag: 'Fashion / Social + Carousel', desc: 'Fashion campaign for Nour — "Wear the moment". Post set plus a swipeable carousel system for the same story.', challenge: 'Strong looks with no way to tell them as one story online.', solution: 'A post set plus a swipeable carousel carrying the same idea forward.', results: 'One story moves across static posts and motion, easy to refresh.' },
  'fragrant-moments':  { tag: 'Fragrance / Social Media', desc: 'A floral & fragrance campaign — "Fragrant Moments" — built around scent storytelling and seasonal mood.', challenge: 'Scent is hard to show without it feeling like stock photos.', solution: 'Mood first — floral imagery, warm light and a seasonal tone.', results: 'One consistent mood, not a product list, easy to extend.' },
  'radiant-skin':      { tag: 'Skincare / Product Set',   desc: 'Product-first social set for a skincare routine — clean layouts, ingredient focus, before–after storytelling.', challenge: 'Premium skincare that still reads clean, not clinical.', solution: 'Four product-first layouts with ingredient callouts and before–after.', results: 'Products lead, in a clean system that scales to new items.' },
  'elegance':          { tag: 'Fashion / Lookbook',       desc: 'Elegance — a lookbook-style campaign pairing outfit styling shots with editorial captions.', challenge: 'Styled looks with no rhythm or narrative between the shots.', solution: 'A lookbook system pairing outfits with editorial captions.', results: 'The collection reads as one spread, not scattered posts.' },
  'timeless':          { tag: 'Fashion / Campaign System', desc: 'A 12-piece fashion campaign system — recurring layout grid, consistent typography, one strong visual idea.', challenge: 'Twelve pieces at risk of looking like twelve separate designs.', solution: 'One grid, one type system and one idea across all twelve.', results: 'Consistent enough to trust, flexible enough to grow.' },
  'ramadan-glow':      { tag: 'Seasonal / Ramadan',       desc: 'Ramadan social campaign — warm, celebratory visuals for a 12-day posting arc.', challenge: 'A 12-day Ramadan arc with energy, without repeating itself.', solution: 'Nine coordinated visuals, warm and festive on one palette.', results: 'A month-long rhythm kept the feed festive without going loud.' },
  'fresh-bake-launch': { tag: 'Bakery / Launch Campaign', desc: 'Full launch campaign for a bakery — 12 designs: launch post, menu, daily specials and story set.', challenge: 'A brand-new bakery needed everything live in one day.', solution: 'A 12-design launch: post, menu, daily specials and story set.', results: 'The launch read as one brand from day one.' },
};

const stats = [
  { target: 180, prefix: '+',  suffix: '', label: 'Campaigns delivered', sub: 'Social & Sponsored' },
  { target: 12,  prefix: '9–', suffix: '', label: 'Designs per plan',    sub: 'Full campaign system' },
  { target: 6,   prefix: '',   suffix: '+', label: 'Months experience',  sub: 'Professional work' },
];

const principles = [
  { t: 'Clarity over decoration', d: 'Designs that explain their own concept — the image does the talking, not the copy.' },
  { t: 'Audience-first', d: 'Every layout starts from who is scrolling and what they need to understand in two seconds.' },
  { t: 'System thinking', d: 'Campaigns are grids, not one-offs — pieces that stay visually consistent.' },
  { t: 'Market ready', d: 'Built for the audience — visuals that convert, tested on live ads.' },
];

const tools = ['Adobe Photoshop', 'Adobe Illustrator', 'Figma', 'Canva'];

const marqueeWords = [
  'Clear Concepts', 'Social Campaigns', 'Sponsored Ads', 'UI Design',
  'Branding Support', 'Posters & Flyers', 'Saudi Market', 'Campaign Systems',
];

const dotSections = [
  { label: 'introduction', id: 'top' },
  { label: 'about', id: 'about' },
  { label: 'selected work', id: 'work' },
  { label: 'approach', id: 'skills' },
  { label: 'experience', id: 'experience' },
  { label: 'contact', id: 'contact' },
];

/* ------------------------------------------------------------------ */
/*  Small motion helpers                                              */
/* ------------------------------------------------------------------ */

function SectionTag({ n, label }) {
  return (
    <div className="flex items-center gap-3 text-[#F5F1E8]/85">
      <span className="mono text-[15px]">{n}</span>
      <span className="h-[1.5px] w-8 bg-[#F5F1E8]/40 inline-block" />
      <span className="mono text-[15px] uppercase tracking-[0.16em]">{label}</span>
    </div>
  );
}

/* fallback when Lenis is unavailable (e.g. reduced-motion) */
function scrollToNative(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* preloader overlay: the name rises word by word, then the whole thing slides up */
function Preloader({ done }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN(v => Math.min(100, v + Math.ceil((100 - v) / 10) + 3)), 110);
    return () => clearInterval(id);
  }, []);
  const words = ['ALAA', 'FAYEZ'];
  return (
    <div className={'fixed inset-0 z-[90] bg-[#0A1931] transition-all duration-700 ' + (done ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100')}>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <div className="flex items-center gap-3 sm:gap-4">
          {words.map((w, i) => (
            <span key={w} className="text-[clamp(34px,7vw,64px)] font-medium tracking-[-0.02em] overflow-hidden">
              <span className="inline-block" style={{ transform: 'translateY(0)' }}>
                <span className="pr-2">{w}</span>
              </span>
            </span>
          ))}
        </div>
        <div className="mono mt-6 text-[12px] tracking-[0.2em] text-[#F5F1E8]/50 uppercase">Graphic Designer</div>
        <div className="mt-10 h-[2px] w-[180px] bg-[#F5F1E8]/15 overflow-hidden rounded-full">
          <div className="h-full bg-[#F5F1E8] transition-[width] duration-150 ease-out" style={{ width: n + '%' }} />
        </div>
        <div className="mono mt-3 text-[11px] text-[#F5F1E8]/40">{String(n).padStart(3, '0')}%</div>
      </div>
    </div>
  );
}

/* word-by-word hero reveal (plays after the preloader lifts) */
function Word({ w, i, dim, go }) {
  if (!go) return <span>{w}&nbsp;</span>;
  return (
    <span className="wr-word" style={{ animationDelay: `${i * 70}ms` }}>
      <span className={dim ? 'text-[#F5F1E8]/78' : ''}>{w}{' '}</span>
    </span>
  );
}

/* count-up number, starts when scrolled into view */
function CountUp({ target, prefix, suffix, start }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0 = null; let raf;
    const dur = 1400;
    const tick = t => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);
  return <>{prefix}{val}{suffix}</>;
}

/* button that leans toward the cursor */
function Magnetic({ children, strength = 0.22 }) {
  const ref = useRef(null);
  const onMove = e => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = 'translate(' + (x * strength).toFixed(1) + 'px,' + (y * strength).toFixed(1) + 'px)';
  };
  const onLeave = () => { const el = ref.current; if (el) el.style.transform = ''; };
  return (
    <span ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="magnetic inline-block">
      {children}
    </span>
  );
}

/* 3D tilt card with subtle inner-image parallax */
function Tilt({ children }) {
  const ref = useRef(null);
  const onMove = e => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.classList.add('tilt-live');
    el.style.transform = 'perspective(900px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg) translateY(-4px)';
    const img = el.querySelector('.tilt-img');
    if (img) img.style.transform = 'translate3d(' + (x * 14).toFixed(1) + 'px,' + (y * 14).toFixed(1) + 'px,0) scale(1.07)';
  };
  const onLeave = () => {
    const el = ref.current; if (!el) return;
    el.classList.remove('tilt-live');
    el.style.transform = '';
    const img = el.querySelector('.tilt-img');
    if (img) img.style.transform = '';
  };
  return (
    <div className="tilt-wrap">
      <div ref={ref} className="tilt" onMouseMove={onMove} onMouseLeave={onLeave}>{children}</div>
    </div>
  );
}

/* custom cursor: precise dot + soft halo that blooms over interactive elements */
function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.body.classList.add('has-cursor');
    const el = ref.current;
    let shown = false;
    const move = e => {
      el.style.transform = 'translate(' + (e.clientX - 4) + 'px,' + (e.clientY - 4) + 'px)';
      if (!shown) { el.style.opacity = '1'; shown = true; }
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const over = !!(t && (t.closest('a, button')));
      el.classList.toggle('cursor-on', over);
    };
    const hide = () => { el.style.opacity = '0'; shown = false; };
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', hide);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', hide);
      document.body.classList.remove('has-cursor');
    };
  }, []);
  return <div ref={ref} className="cursor-dot" />;
}

/* thin scroll-progress bar under the header */
function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = 'scaleX(' + p + ')';
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[70] h-[2px] pointer-events-none">
      <div ref={ref} className="h-full origin-left scale-x-0 bg-[#F5F1E8]" />
    </div>
  );
}

/* right-edge section indicator dots */
function SectionDots() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => {
        if (e.isIntersecting) {
          const i = dotSections.findIndex(s => s.id === e.target.id);
          if (i >= 0) setIdx(i);
        }
      }),
      { rootMargin: '-40% 0px -50% 0px' }
    );
    dotSections.forEach(s => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <nav className="hidden xl:flex flex-col items-center gap-4 fixed right-14 top-1/2 -translate-y-1/2 z-40">
      {dotSections.map((s, i) => (
        <button
          key={s.id}
          onClick={() => { const L = window.__alaaLenis; if (L) L.scrollTo('#' + s.id, { offset: -56 }); else document.getElementById(s.id).scrollIntoView({ behavior: 'smooth' }); }}
          className={'dot ' + (i === idx ? 'dot-on' : '')}
          aria-label={s.label}
        >
          <span className="dot-label">{s.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ------------------------------------------------------------------ */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(-1); // open project index, -1 = none
  const [imgIdx, setImgIdx] = useState(0);
  const [dir, setDir] = useState(1);        // modal slide direction
  const [gp, setGp] = useState(0);          // gallery progress 0..1
  const [statsIn, setStatsIn] = useState(false);
  const [swipeX, setSwipeX] = useState(null);
  const galleryRef = useRef(null);
  const statsRef = useRef(null);
  const [loaded, setLoaded] = useState(false); // preloader done

  /* smooth scroll (Lenis) */
  const lenisRef = useRef(null);
  const go = (id) => { const l = lenisRef.current; if (l && document.getElementById(id)) l.scrollTo('#' + id, { offset: -56 }); else scrollToNative(id); };
  const goTop = () => { const l = lenisRef.current; l ? l.scrollTo(0, { duration: 1.1 }) : window.scrollTo({ top: 0, behavior: 'smooth' }); };

  /* lenis init — keep it alive until the preloader is out */
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof Lenis === 'undefined') return;
    const l = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.4 });
    lenisRef.current = l;
    window.__alaaLenis = l;
    let raf;
    const loop = t => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); l.destroy(); };
  }, []);

  /* preloader: fade out once fonts + the hero image have settled */
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(t);
  }, []);

  /* reveal on scroll */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('in-view')),
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* header state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* gallery progress */
  useEffect(() => {
    const el = galleryRef.current; if (!el) return;
    const on = () => setGp(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
    on();
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, []);

  /* start the stat counters when visible */
  useEffect(() => {
    const el = statsRef.current; if (!el) return;
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setStatsIn(true)), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* modal open/close */
  const openProject = (i) => { setActive(i); setImgIdx(0); setDir(1); setSwipeX(null); };
  const closeProject = () => setActive(-1);

  const modalCount = active >= 0 ? projects[active].images.length : 0;
  const modalNext = () => { setDir(1); setImgIdx(v => (v + 1) % modalCount); };
  const modalPrev = () => { setDir(-1); setImgIdx(v => (v - 1 + modalCount) % modalCount); };

  useEffect(() => {
    if (active < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeProject();
      if (e.key === 'ArrowRight') { setDir(1); setImgIdx(v => (v + 1) % projects[active].images.length); }
      if (e.key === 'ArrowLeft') { setDir(-1); setImgIdx(v => (v - 1 + projects[active].images.length) % projects[active].images.length); }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    const L = window.__alaaLenis; if (L) L.stop();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (L) L.start();
    };
  }, [active]);

  /* preload neighbouring modal images */
  useEffect(() => {
    if (active < 0) return;
    const imgs = projects[active].images;
    [(imgIdx + 1) % imgs.length, (imgIdx - 1 + imgs.length) % imgs.length].forEach(i => {
      const im = new Image();
      im.src = imgs[i];
    });
  }, [active, imgIdx]);

  const galleryScroll = (d) => {
    const el = galleryRef.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const open = active >= 0 ? projects[active] : null;

  return (
    <div className="min-h-screen w-full bg-[#0A1931] text-[#F5F1E8] overflow-x-clip">
      <Preloader done={loaded} />
      <Cursor />
      <ScrollProgress />
      <SectionDots />

      {/* ============================= HEADER ============================= */}
      <header
        className={`sticky top-[2px] z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A1931]/85 backdrop-blur-xl border-[#F5F1E8]/10'
            : 'bg-[#0A1931] border-[#F5F1E8]/10'
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-8 lg:px-14 h-[68px] flex items-center justify-between">
          <button onClick={goTop} className="text-[16px] font-medium tracking-tight">
            Alaa Fayez<span className="text-[#F5F1E8]/40"> — Graphic Designer</span>
          </button>
          <a href="mailto:alaafayez05@gmail.com" className="hidden md:inline mono text-[12px] text-[#F5F1E8]/50 hover:text-[#F5F1E8] transition-colors">
            alaafayez05@gmail.com
          </a>
          <Magnetic>
            <a
              href="https://wa.me/201023913303"
              target="_blank" rel="noopener"
              aria-label="Chat on WhatsApp"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 transition-colors hover:bg-emerald-400/20"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.857-2.03-.957-.273-.099-.471-.148-.67.15-.197.297-.767.956-.94 1.154-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.058-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.586-.916-2.159-.242-.558-.487-.482-.669-.49-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.211 5.106 4.495.714.306 1.262.489 1.698.625.721.227 1.377.194 1.896.116.578-.085 1.776-.718 2.024-1.413.248-.695.248-1.288.173-1.413-.074-.124-.272-.198-.57-.347zM12.04 21.95h-.003a9.9 9.9 0 01-5.04-1.382l-.36-.214-3.75.982.998-3.66-.233-.38a9.87 9.87 0 01-1.51-5.26c.002-5.45 4.443-9.883 9.894-9.882a9.87 9.87 0 016.056 2.107 9.82 9.82 0 013.28 7.26c-.002 5.45-4.444 9.883-9.89 9.882zm8.413-18.29A11.8 11.8 0 0012.04 0C5.672 0 .444 5.227.44 11.6a11.6 11.6 0 001.55 5.685l-.003.001L.44 23.5l6.48-1.702h.003a11.8 11.8 0 005.114 1.208h.003c6.37 0 11.598-5.227 11.598-11.6a11.52 11.52 0 00-3.388-8.205z"/>
              </svg>
            </a>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => go('contact')}
              className="rounded-full bg-[#F5F1E8] px-5 py-2 text-[13px] font-semibold text-[#0A1931] hover:bg-white transition-colors"
            >
              Contact me
            </button>
          </Magnetic>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-14">
        {/* ============================= 01 INTRO ============================= */}
        <section id="top" className="relative pt-16 md:pt-28 pb-12 md:pb-16 overflow-hidden">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="grain" />
          <div className="relative reveal in-view flex flex-col items-center text-center">
            {/* top strip: centered editorial info */}
            <div className="flex flex-col items-center gap-5">
              <SectionTag n="01" label="/ introduction" />

              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/5 px-4 py-1.5 mono text-[11px] text-emerald-300/90">
                  <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" />
                  Available for work
                </span>
                <span className="h-1 w-1 rounded-full bg-[#F5F1E8]/20 hidden sm:block" />
                <span className="mono text-[11px] text-[#F5F1E8]/50 uppercase tracking-[0.12em]">Based in Egypt</span>
              </div>
            </div>

            {/* title */}
            <h1 className="mt-14 md:mt-20 text-center">
              <span className="text-[clamp(50px,6.6vw,96px)] leading-[1.04] font-bold tracking-[-0.02em]">
                <Word w="Graphic" i={0} go={loaded} />
                <Word w="Designer" i={1} go={loaded} />
              </span>
            </h1>

            <p className="mt-6 max-w-[480px] text-[clamp(13px,1.3vw,16px)] font-light leading-[1.7] text-[#F5F1E8]/60">
              Building campaigns that speak before the copy does.
            </p>

            {/* CTA: one primary button + one subtle text link */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <Magnetic>
                <button
                  onClick={() => go('work')}
                  className="inline-flex items-center gap-3 rounded-full bg-[#F5F1E8] px-8 h-[54px] text-[15px] font-semibold text-[#0A1931] hover:bg-white transition-colors"
                >
                  View selected work
                  <span className="scroll-cue">↓</span>
                </button>
              </Magnetic>
              <button
                onClick={() => go('contact')}
                className="group inline-flex items-center gap-2 mono text-[12px] uppercase tracking-[0.14em] text-[#F5F1E8]/55 hover:text-[#F5F1E8] transition-colors"
              >
                Start a conversation
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </section>

        {/* ============================= 02 ABOUT ============================= */}
        <section id="about" className="py-14 md:py-20 border-t border-[#F5F1E8]/10">
          <div className="grid md:grid-cols-[180px_1fr] gap-8 md:gap-16">
            <SectionTag n="02" label="/ about me" />
            <div className="reveal grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-[clamp(20px,2.8vw,28px)] leading-[1.35] font-medium tracking-[-0.01em]">
                  Junior Graphic Designer with <span className="bg-[#F5F1E8] text-[#0A1931] px-2 rounded">1 year of learning</span> and +6 months of professional experience.
                </p>
                <div ref={statsRef} className="grid grid-cols-3 gap-6">
                  {stats.map(s => (
                    <div key={s.label}>
                      <div className="text-[clamp(28px,3.6vw,42px)] font-medium tracking-[-0.02em] leading-none">
                        <CountUp target={s.target} prefix={s.prefix} suffix={s.suffix} start={statsIn} />
                      </div>
                      <div className="mt-2 text-[12px] text-[#F5F1E8]/75">{s.label}</div>
                      <div className="mono text-[10px] text-[#F5F1E8]/55 mt-0.5">{s.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative w-full max-w-[320px] aspect-[3/4] overflow-hidden rounded-2xl bg-transparent">
                <img
                  src={portrait}
                  alt="Alaa Fayez"
                  className="absolute inset-0 h-full w-full object-cover rounded-2xl hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ============================= 03 SOCIAL MEDIA DESIGNS ============================= */}
        <section id="work" className="py-14 md:py-20 border-t border-[#F5F1E8]/10">
          <div>
            <SectionTag n="03" label="/ social media designs" />
            <h2 className="mt-5 text-[clamp(28px,4vw,42px)] font-medium tracking-[-0.01em]">
              Social Media Designs
            </h2>
          </div>

          {/* 2-column grid layout */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                onClick={() => openProject(i)}
                className="group text-left reveal"
                style={{ '--rd': String(i * 80 + 100) + 'ms' }}
              >
                <Tilt>
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl border border-[#F5F1E8]/10 bg-[#112240] group-hover:border-[#F5F1E8]/30 transition-colors">
                    <img
                      src={p.images[0]}
                      alt={p.name + ' — ' + (meta[p.slug]?.tag || '') + ' campaign by Alaa Fayez'}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1931] via-[#0A1931]/60 to-transparent pt-16 pb-5 px-5">
                      <div className="text-[clamp(16px,2.2vw,18px)] md:text-[clamp(18px,2.5vw,20px)] font-medium tracking-tight">{p.name}</div>
                      <div className="mt-1 mono text-[11px] text-[#F5F1E8]/65">Open project →</div>
                    </div>
                  </div>
                </Tilt>
              </button>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <a
              href="https://www.behance.net/alaafayez4"
              target="_blank" rel="noopener"
              className="mono text-[11px] text-[#F5F1E8]/60 underline decoration-[#F5F1E8]/20 underline-offset-4 hover:text-[#F5F1E8] transition-colors"
            >
              more on Behance →
            </a>
          </div>
        </section>

        {/* ============================= 03 PRINCIPLES / SKILLS ============================= */}
        <section id="skills" className="py-14 md:py-20 border-t border-[#F5F1E8]/10">
          <div className="reveal">
            <SectionTag n="04" label="/ approach" />
            <div className="mt-10 grid md:grid-cols-2 gap-x-16 gap-y-10">
              {principles.map((p, i) => (
                <div key={p.t} className="flex gap-5 border-t border-[#F5F1E8]/10 pt-6">
                  <span className="mono text-[11px] text-[#F5F1E8]/60">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-[19px] font-medium tracking-tight">{p.t}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-[#F5F1E8]/68 max-w-[360px]">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center gap-3">
              <span className="mono text-[12px] uppercase tracking-[0.14em] text-[#F5F1E8]/55 mr-2">Tools</span>
              {tools.map(t => (
                <span key={t} className="rounded-full border border-[#F5F1E8]/20 px-4 py-1.5 text-[13.5px] text-[#F5F1E8]/85 hover:bg-[#F5F1E8]/10 transition-colors">{t}</span>
              ))}
              {['Social Media Designs', 'Sponsored Ads', 'Posters & Flyers', 'UI Design'].map(t => (
                <span key={t} className="rounded-full border border-[#F5F1E8]/20 px-4 py-1.5 text-[13.5px] text-[#F5F1E8]/85 hover:bg-[#F5F1E8]/10 transition-colors">{t}</span>
              ))}
            </div>
          </div>
        </section>

        {/* marquee ticker */}
        <section className="py-6 border-t border-[#F5F1E8]/10 overflow-hidden">
          <div className="marquee-track">
            {[0, 1].map(k => (
              <div key={k} className="flex shrink-0 items-center">
                {marqueeWords.map(w => (
                  <span key={w + k} className="flex items-center">
                    <span className="mono text-[12px] uppercase tracking-[0.2em] text-[#F5F1E8]/60 px-8">{w}</span>
                    <span className="text-[#F5F1E8]/35">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ============================= 05 EXPERIENCE ============================= */}
        <section id="experience" className="py-14 md:py-20 border-t border-[#F5F1E8]/10">
          <div className="reveal">
            <SectionTag n="05" label="/ experience" />
            <div className="mt-8 rounded-2xl border border-[#F5F1E8]/10 bg-[#112240]/50 p-7 md:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-[22px] font-medium tracking-tight">Graphic Designer — Marketing Company</h3>
                  <div className="mt-2 mono text-[12px] uppercase tracking-[0.12em] text-[#F5F1E8]/60">Social Campaigns • Full Campaigns</div>
                </div>
                <span className="mono text-[12px] text-[#F5F1E8]/60 border border-[#F5F1E8]/20 rounded-full px-3 py-1">2026 — Present</span>
              </div>
              <ul className="mt-7 space-y-3 text-[15.5px] leading-relaxed text-[#F5F1E8]/70 max-w-[720px]">
                <li className="flex gap-3"><span className="mt-[8px] h-1 w-1 rounded-full bg-[#F5F1E8]/60 shrink-0" />Designed <span className="text-[#F5F1E8]">+180 social media campaigns</span> with a consistent visual system.</li>
                <li className="flex gap-3"><span className="mt-[8px] h-1 w-1 rounded-full bg-[#F5F1E8]/60 shrink-0" />Created sponsored ads for different industries and target audiences.</li>
                <li className="flex gap-3"><span className="mt-[8px] h-1 w-1 rounded-full bg-[#F5F1E8]/60 shrink-0" />Built reusable templates to speed up delivery while keeping each campaign conceptually unique.</li>
              </ul>
            </div>

            {/* education */}
            <div className="mt-6 rounded-2xl border border-[#F5F1E8]/10 bg-[#112240]/50 p-7 md:p-10 flex flex-col md:flex-row gap-6">
              <div className="md:w-[220px] shrink-0">
                <div className="mono text-[12px] uppercase tracking-[0.14em] text-[#F5F1E8]/55">Education</div>
                <div className="mt-3 text-[17px] font-medium leading-snug">Faculty of Management Technology & Information Systems</div>
                <div className="mono text-[12px] text-[#F5F1E8]/60 mt-2">Dept. TIS • Graduated 2025</div>
              </div>
              <div className="flex-1 text-[15.5px] leading-relaxed text-[#F5F1E8]/70 max-w-[560px]">
                <span className="text-[#F5F1E8]">Graduation project:</span> Website & mobile app for Egyptian Antiquities, Tourism and Trips — UI design for the website and app, building one clear journey around Egyptian heritage.
              </div>
            </div>
          </div>
        </section>

        {/* ============================= 06 CONTACT ============================= */}
        <section id="contact" className="py-16 md:py-24 border-t border-[#F5F1E8]/10">
          <div className="reveal">
            <SectionTag n="06" label="/ contact" />
            <h2 className="mt-10 text-[clamp(46px,8vw,104px)] leading-[0.98] font-medium tracking-[-0.02em]">
              Let’s make<br /><span className="text-[#F5F1E8]/72">something clear.</span>
            </h2>
            <p className="mt-7 text-[16.5px] leading-relaxed text-[#F5F1E8]/70 max-w-[460px]">
              Available for full-time / part-time — on-site & remote. I respond fast on WhatsApp and email.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href="https://wa.me/201023913303"
                  target="_blank" rel="noopener"
                  className="inline-flex h-[48px] items-center rounded-full bg-[#F5F1E8] px-7 text-[14.5px] font-semibold text-[#0A1931] hover:bg-white transition-colors"
                >
                  WhatsApp • 0102 391 3303
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="mailto:alaafayez05@gmail.com"
                  className="inline-flex h-[48px] items-center rounded-full border border-[#F5F1E8]/20 px-7 text-[14.5px] font-medium hover:bg-[#F5F1E8]/10 transition-colors"
                >
                  alaafayez05@gmail.com
                </a>
              </Magnetic>
            </div>

            <div className="mt-16 border-t border-[#F5F1E8]/10 pt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="mono text-[11.5px] text-[#F5F1E8]/55">© 2026 Alaa Fayez — All rights reserved</span>
              <div className="flex flex-wrap gap-5">
                {[
                  ['Behance', 'https://www.behance.net/alaafayez4'],
                  ['Instagram', 'https://www.instagram.com/alaa.fayez.526'],
                  ['Facebook', 'https://www.facebook.com/share/1Fo88NGAbH/?mibextid=wwXIfr'],
                ].map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noopener"
                    className="mono text-[11px] text-[#F5F1E8]/55 underline decoration-[#F5F1E8]/15 underline-offset-4 hover:text-[#F5F1E8] transition-colors">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================= PROJECT MODAL ============================= */}
      {open && (
        <div
          className="modal-backdrop fixed inset-0 z-[100] bg-[#050B18]/90 backdrop-blur-md grid place-items-center p-4 md:p-8"
          onClick={e => e.target === e.currentTarget && closeProject()}
        >
          <div className="modal-card relative w-full max-w-[580px] max-h-[92vh] overflow-y-auto rounded-3xl border border-[#F5F1E8]/15 bg-[#112240] shadow-2xl">
            <button
              onClick={closeProject}
              className="absolute top-4 right-4 z-10 h-9 w-9 grid place-items-center rounded-full bg-[#0A1931]/70 backdrop-blur text-[#F5F1E8] hover:bg-[#F5F1E8] hover:text-[#0A1931] transition-colors"
              aria-label="Close"
            >
              ✕
            </button>

            <div className="flex items-center px-6 py-4 pr-16 border-b border-[#F5F1E8]/10">
              <div>
                <div className="mono text-[11px] uppercase tracking-[0.14em] text-[#F5F1E8]/55">{meta[open.slug]?.tag}</div>
                <div className="mt-1 text-[18px] font-medium tracking-tight">{open.name}</div>
              </div>
            </div>

            <div
              className="relative mx-auto w-fit max-w-full overflow-hidden rounded-2xl select-none bg-[#050B18]"
              onTouchStart={e => setSwipeX(e.touches[0].clientX)}
              onTouchEnd={e => {
                if (swipeX == null) return;
                const dx = e.changedTouches[0].clientX - swipeX;
                setSwipeX(null);
                if (Math.abs(dx) > 48) (dx < 0 ? modalNext : modalPrev)();
              }}
            >
              <img
                key={imgIdx}
                src={open.images[imgIdx]}
                alt={open.name + ' (' + (meta[open.slug]?.tag || '') + '), design ' + (imgIdx + 1) + ' of ' + open.images.length + ' — by Alaa Fayez'}
                className={'block h-auto max-h-[46vh] w-auto max-w-[420px] ' + (dir >= 0 ? 'mi-right' : 'mi-left')}
              />
              <button
                onClick={modalPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full bg-[#0A1931]/60 backdrop-blur border border-[#F5F1E8]/20 hover:bg-[#F5F1E8] hover:text-[#0A1931] transition-colors"
                aria-label="Previous image"
              >←</button>
              <button
                onClick={modalNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 grid place-items-center rounded-full bg-[#0A1931]/60 backdrop-blur border border-[#F5F1E8]/20 hover:bg-[#F5F1E8] hover:text-[#0A1931] transition-colors"
                aria-label="Next image"
              >→</button>
            </div>

            <div className="px-6 py-4 border-t border-[#F5F1E8]/10">
              <div className="flex items-start justify-between gap-4">
                <p className="text-[14.5px] leading-relaxed text-[#F5F1E8]/70">{meta[open.slug]?.desc}</p>
                <span className="mono text-[12px] text-[#F5F1E8]/60 shrink-0 pt-0.5">
                  {String(imgIdx + 1).padStart(2, '0')} / {String(open.images.length).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-3 border-t border-[#F5F1E8]/10 pt-4">
                <div>
                  <div className="mono text-[10.5px] uppercase tracking-[0.16em] text-[#F5F1E8]/45">Challenge</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#F5F1E8]/72">{meta[open.slug]?.challenge}</p>
                </div>
                <div>
                  <div className="mono text-[10.5px] uppercase tracking-[0.16em] text-[#F5F1E8]/45">Solution</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#F5F1E8]/72">{meta[open.slug]?.solution}</p>
                </div>
                <div>
                  <div className="mono text-[10.5px] uppercase tracking-[0.16em] text-[#F5F1E8]/45">Result</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#F5F1E8]/72">{meta[open.slug]?.results}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
