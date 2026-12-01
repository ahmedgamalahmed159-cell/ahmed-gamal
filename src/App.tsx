/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Database,
  Cpu,
  Layers,
  Brain,
  Mail,
  MessageCircle,
  ArrowRight,
  Clock,
  CheckCircle,
  Menu,
  X,
  Phone,
  BarChart3,
  Zap,
  Youtube,
  BookOpen,
  BadgeCheck,
  ExternalLink,
  Download,
  Linkedin,
  MapPin
} from 'lucide-react';

// --- Types ---

interface Service {
  id: string;
  title: string;
  icon: any;
  description: string;
  benefits: string[];
  waMessage: string;
  cta: string;
}

interface Project {
  title: string;
  tag: string;
  description: string;
  link?: string;
  linkLabel?: string;
  image?: string;
  bullets?: string[];
  gallery?: string[];
}

// --- Data ---

const SERVICES: Service[] = [
  {
    id: 'content',
    title: 'Educational Content Production',
    icon: Layers,
    description: 'End-to-end production of Arabic educational content: structured study materials, explainer videos with motion graphics and voiceover, and channel management.',
    benefits: ['Study guides & revision PDFs', 'Explainer video production', 'Channel management', 'Curriculum structuring'],
    waMessage: 'I am interested in educational content production.',
    cta: 'Produce My Content'
  }
];

const PROJECTS: Project[] = [
  {
    title: 'Study Helper (مساعد المذاكرة)',
    tag: 'Small tool',
    description: 'A small tool I built to cut study-prep time: paste lecture notes in English or Arabic and get key points and exam-style practice questions.',
    image: '/book/pages/008.jpg',
    link: '#lab',
    linkLabel: 'Try it live on the page',
    bullets: [
      'Rule-based, built on word frequency and sentence patterns. It is not an AI language model.',
      'Runs in the browser; nothing pasted is sent anywhere.',
      'Sample text comes from my Economic Development book.'
    ]
  },
  {
    title: 'Et3alem (اتعلم) Learning Platform',
    tag: 'Live product',
    description: 'My own Arabic learning platform for commerce students: video lectures, study materials, and academic resources. Built with React, TypeScript, and Firebase using AI-assisted development.',
    link: 'https://atallm.vercel.app',
    linkLabel: 'Visit the live platform'
  },
  {
    title: 'Et3alem YouTube Channels',
    tag: 'Published content',
    description: 'Arabic explainer videos with motion graphics and voiceover, written and produced by me: lecture explanations on @ahmedgamal-k9n and a tech/AI series on @Et3alem-i4v.',
    link: 'https://www.youtube.com/@Et3alem-i4v',
    linkLabel: 'Watch on YouTube'
  },
  {
    title: 'Rahab Al-Bayan Level 1 (أُؤَسِّسُ الْقِرَاءَةَ)',
    tag: 'Published book',
    description: 'An illustrated Arabic book for teaching children to read and write, 83 pages. Printable PDF for practice at home: letters, vowel marks and long vowels, with words, sentences and reading and writing exercises.',
    image: '/rahab/b1/composite.jpg',
    link: 'https://nafezly.com/service/108106',
    linkLabel: 'View the listing',
    gallery: [2,3,4,5,6,7].map(n => `/rahab/b1/p-${String(n).padStart(2, '0')}.jpg`),
    bullets: [
      'Designed and produced by me, from lettering to print-ready PDF.',
      'Listed for sale at $5 on Nafezly and Kafiil.',
      'Preview pages shown here; the full book is on the listings.'
    ]
  },
  {
    title: 'Rahab Al-Bayan Preparatory Level (أَتَعَلَّمُ الْحُرُوفَ)',
    tag: 'Book',
    description: 'The preparatory-level book of the same illustrated Arabic children\'s series, 69 pages, completed and pending publication.',
    image: '/rahab/b2/composite.jpg',
    gallery: [2,3,4,5,6,7].map(n => `/rahab/b2/p-${String(n).padStart(2, '0')}.jpg`),
    bullets: [
      'Designed and produced by me, from lettering to print-ready PDF.',
      'Preview pages shown here.'
    ]
  },
  {
    title: 'Intermediate Accounting Study Notes (مذكرة المحاسبة المتوسطة)',
    tag: 'Selected project',
    description: 'A bilingual Arabic/English study note page: Chapter 2, Part 2, third year, English program.',
    image: '/images/projects/p11.jpg',
    link: '/images/projects/p11.jpg',
    linkLabel: 'Open the full page',
    bullets: [
      'Statements and reconciliations laid out step by step.',
      'Arabic explanations beside the English terms.'
    ]
  },
  {
    title: 'Et3alem Platform UI Design (اتعلم)',
    tag: 'Selected project',
    description: 'Design and development of the platform interface.',
    image: '/images/projects/p1.jpg',
    bullets: [
      'Professional UI design for the Et3alem platform.',
      'Organizing and categorizing sections to make access easy for students.',
      'Responsive code that works excellently on mobile screens.'
    ]
  },
  {
    title: 'CV Design (تصميم سيرة ذاتية)',
    tag: 'Selected project',
    description: 'CV design and structuring. Shown sample is anonymized.',
    image: '/images/projects/p2.jpg',
    bullets: [
      'Highlighting skills and strengths clearly and elegantly.',
      'Clean, eye-friendly structural formatting for easy reading.',
      'Using clear, relevant wording for the target role.'
    ]
  },
  {
    title: 'Database Project (مشروع قاعدة البيانات)',
    tag: 'Selected project',
    description: 'An integrated system for storing and analyzing data.',
    image: '/images/projects/p3.jpg',
    bullets: [
      'Building a database that links its tables together.',
      'Designing query interfaces to make report extraction easy.',
      'Organizing information to save time and effort.'
    ]
  },
  {
    title: 'Sales and Profitability Analysis - Excel (تحليل مبيعات وربحية)',
    tag: 'Selected project',
    description: 'Data analysis and report generation.',
    image: '/images/projects/p4.jpg',
    bullets: [
      'Preparing data analysis to extract periodic reports.',
      'Calculating profitability and sales ratios with high accuracy.',
      'Preparing statistical tables and formulas for easy reading.'
    ]
  },
  {
    title: 'Study Notes Typesetting (إخراج وتنسيق المذكرات)',
    tag: 'Selected project',
    description: 'Design of study booklets and academic books.',
    image: '/images/projects/p5.jpg',
    bullets: [
      'Formatting paragraphs and text in a way that makes studying inviting.',
      'Organizing indexes and headings methodically for easy access.',
      'Complete professional typesetting that raises the quality of the academic content.'
    ]
  },
  {
    title: 'Educational Visual Content (المحتوى البصري التعليمي)',
    tag: 'Selected project',
    description: 'Designs and infographics for curricula.',
    image: '/images/projects/p6.jpg',
    bullets: [
      'Summarizing full chapters into focused points.',
      'Focusing on key exam terminology.',
      'Designing content in Ahmed Gamal signature style.'
    ]
  },
  {
    title: 'Mind Map Design (تصميم الخرائط الذهنية)',
    tag: 'Selected project',
    description: 'Simplifying curricula through visual maps.',
    image: '/images/projects/p7.jpg',
    bullets: [
      'Turning complex texts into interconnected mind maps.',
      'Using colors and shapes to strengthen visual memory.',
      'Summarizing curricula to make final revision easier.'
    ]
  },
  {
    title: 'Comparison Tables (إعداد جداول المقارنات)',
    tag: 'Selected project',
    description: 'Organizing academic data clearly.',
    image: '/images/projects/p8.jpg',
    bullets: [
      'Designing tables that simplify differences and concepts.',
      'Formatting page margins and highlighting headings.',
      'Organizing dense text professionally.'
    ]
  },
  {
    title: 'Final Revision Files (ملفات المراجعات النهائية)',
    tag: 'Selected project',
    description: 'Design of worksheets and exam templates.',
    image: '/images/projects/p9.jpg',
    bullets: [
      'Organized formatting of exam questions.',
      'Comfortable spaces for model answers.',
      'Page typesetting that reflects precise work.'
    ]
  },
  {
    title: 'Report Formatting (تنسيق وإعداد التقارير)',
    tag: 'Selected project',
    description: 'Typesetting official and academic reports. Shown sample has student identifiers removed.',
    image: '/images/projects/p10.jpg',
    bullets: [
      'Preparing professional reports that reflect accurate, professional work.',
      'Formatting margins and fonts to official standards.',
      'Presenting results and recommendations clearly and convincingly.'
    ]
  },
  {
    title: 'Earlier Arabic Portfolio',
    tag: 'Earlier work',
    description: 'My earlier Arabic portfolio site. Personal details of other people in its images have been hidden.',
    link: '/old-portfolio/',
    linkLabel: 'View the earlier portfolio'
  },
  {
    title: 'Automation ROI Calculator',
    tag: 'Interactive demo',
    description: 'The calculator below is a demonstration of the kind of interactive tools I build. Its estimate is illustrative, not a quote.',
  }
];

const CERTIFICATES = [
  {
    title: 'Gemini Certified Educator',
    issuer: 'Google for Education',
    detail: 'Issued Oct 2025 · valid through Oct 2028'
  },
  {
    title: 'AI Fluency: Framework and Foundations',
    issuer: 'Claude Academy (Anthropic)',
    detail: 'Completed Oct 2026',
    link: 'https://academy.claude.com/verify/b39c410378a45616b9b8d4ac6ea1764c'
  },
  {
    title: 'AI Capabilities and Limitations',
    issuer: 'Claude Academy (Anthropic)',
    detail: 'Completed Oct 2026',
    link: 'https://academy.claude.com/verify/d8700baa8c60e9cc6e6094d4ec6e7a81'
  },
  {
    title: 'Introduction to AI',
    issuer: 'Course completion',
    detail: 'Completed Oct 2026 · final quiz 12/12'
  }
];

const SKILLS = [
  'AI-assisted research', 'Prompt design', 'Arabic content review',
  'Fact-checking', 'Excel analysis', 'Google Sheets',
  'Educational content', 'Voiceover & video production',
  'React / TypeScript (AI-assisted)', 'Firebase', 'GitHub', 'Vercel'
];

// --- Components ---

const Sticker = ({ children, className = '', color = 'bg-[#2de2c5]' }: { children: ReactNode; className?: string; color?: string }) => (
  <span className={`inline-block font-black uppercase tracking-wider text-[11px] md:text-xs px-3 py-2 rounded-lg border-2 border-cream/20 ${color} ${className}`}>{children}</span>
);

const Nav = () => (
  <nav className="fixed top-0 inset-x-0 z-50 bg-[#070b1d]/85 backdrop-blur border-b-2 border-cream/20">
    <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
      <a href="#" className="font-sans font-extrabold tracking-tighter text-3xl text-coral leading-none">AG</a>
      <div className="hidden md:flex gap-8 text-sm font-bold">
        {[['Work','#work'],['About','#about'],['Certificates','#certs'],['Contact','#contact']].map(([n,h]) => (
          <a key={n} href={h} className="hover:text-coral transition-colors">{n}</a>
        ))}
      </div>
      <a href="https://wa.me/201101377014" className="bg-cream text-[#070b1d] px-5 py-2 rounded-full text-sm font-bold hover:bg-coral transition-colors">WhatsApp me</a>
    </div>
  </nav>
);

const PHOTOS: Record<string,string> = { '1': '/images/me/purple.jpg', '2': '/images/me/bw-seated.jpg', '3': '/images/me/bw-standing.jpg', '4': '/images/me/steps.jpg' };
// ---------- Motion layer ----------
const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SplitWord = ({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span className="inline-block" initial={reduce ? false : { y: '110%', rotate: 8, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ delay: delay + i * 0.06, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>{ch}</motion.span>
        </span>
      ))}
    </span>
  );
};

const CountUp = ({ to }: { to: number }) => {
  const [v, setV] = useState(prefersReduced() ? to : 0);
  useEffect(() => {
    if (prefersReduced()) return;
    let raf = 0; const t0 = performance.now() + 700;
    const tick = (t: number) => { const p = Math.min(Math.max((t - t0) / 1600, 0), 1); setV(Math.round(to * (1 - Math.pow(1 - p, 4)))); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{v}</>;
};

const FX = ({ route }: { route: string }) => {
  const firstRun = useRef(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // starfield: drifting violet and gold particles with mouse + scroll parallax (like the old WebGL world)
  useEffect(() => {
    const c = canvasRef.current!; const ctx = c.getContext('2d')!;
    const reduce = prefersReduced();
    let w = 0, h = 0, raf = 0; const mouse = { x: 0, y: 0 };
    const nav: any = navigator; const lite = window.innerWidth < 768 || (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
    if (lite) document.documentElement.classList.add('lite');
    const dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    const N = lite ? 26 : 90; let lastT = 0;
    const P = Array.from({ length: N }, () => ({ x: Math.random(), y: Math.random(), z: 0.2 + Math.random() * 0.8, vx: (Math.random() - 0.5) * 0.00006, vy: (Math.random() - 0.5) * 0.00006, gold: Math.random() < 0.22 }));
    const resize = () => { w = window.innerWidth; h = window.innerHeight; c.width = w * dpr; c.height = h * dpr; c.style.width = w + 'px'; c.style.height = h + 'px'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = (t = 0) => {
      if (lite && t - lastT < 33 && t) { raf = requestAnimationFrame(draw); return; } lastT = t;
      ctx.clearRect(0, 0, w, h);
      const sy = window.scrollY;
      const pts = P.map(p => {
        if (!reduce) { p.x = (p.x + p.vx * 16 + 1) % 1; p.y = (p.y + p.vy * 16 + 1) % 1; }
        const x = p.x * w + mouse.x * 30 * p.z;
        const y = (((p.y * h - sy * 0.15 * p.z) % h) + h) % h + mouse.y * 30 * p.z;
        return { x, y, z: p.z, gold: p.gold };
      });
      for (let i = 0; !lite && i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = dx * dx + dy * dy;
          if (d < 14000) { ctx.strokeStyle = `rgba(91,108,255,${0.16 * (1 - d / 14000)})`; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
        }
      }
      pts.forEach(p => { ctx.fillStyle = p.gold ? 'rgba(45,226,197,0.9)' : 'rgba(190,170,255,0.8)'; ctx.beginPath(); ctx.arc(p.x, p.y, 0.9 + p.z * 1.4, 0, 6.283); ctx.fill(); });
      if (!reduce && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / w - 0.5; mouse.y = e.clientY / h - 0.5; };
    resize(); draw();
    window.addEventListener('resize', resize); window.addEventListener('pointermove', onMove, { passive: true });
    const vis = () => { if (!document.hidden && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } };
    document.addEventListener('visibilitychange', vis);
    if (reduce) window.addEventListener('scroll', draw, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', vis); window.removeEventListener('scroll', draw); };
  }, []);

  // cursor glow + ring, scroll progress bar
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches; const reduce = prefersReduced();
    let tx = window.innerWidth / 2, ty = window.innerHeight / 3, gx = tx, gy = ty, rx = tx, ry = ty, raf = 0;
    const onMove = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08; rx += (tx - rx) * 0.22; ry += (ty - ry) * 0.22;
      if (glowRef.current) glowRef.current.style.transform = `translate3d(${gx - 260}px,${gy - 260}px,0)`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx - 16}px,${ry - 16}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    const onScroll = () => { const m = document.documentElement.scrollHeight - window.innerHeight; if (barRef.current) barRef.current.style.transform = `scaleX(${m > 0 ? window.scrollY / m : 0})`; };
    if (fine && !reduce) { window.addEventListener('pointermove', onMove, { passive: true }); raf = requestAnimationFrame(loop); } else { if (glowRef.current) glowRef.current.style.display = 'none'; if (ringRef.current) ringRef.current.style.display = 'none'; }
    const hov = (e: Event) => { const t = (e.target as HTMLElement).closest('a,button'); ringRef.current?.classList.toggle('ring-big', !!t); };
    window.addEventListener('mouseover', hov);
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); window.removeEventListener('mouseover', hov); };
  }, []);

  // scroll reveals (CSS driven) + 3D tilt on project/certificate cards
  useEffect(() => {
    if (prefersReduced()) return;
    if (route) return;
    let cleanup = () => {};
    const timer = setTimeout(() => {
    const root = document.getElementById('site'); if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>('section h2, section > div > p, #about p, .grid > *, #about img, section > img, section .flex.flex-wrap.gap-3 > *'))
      .filter(el => !el.closest('header') && !el.closest('[data-noreveal]'));
    const sib = new Map<Element, number>();
    targets.forEach(el => { const i = sib.get(el.parentElement!) || 0; sib.set(el.parentElement!, i + 1); el.dataset.rv = el.tagName === 'H2' ? 'h' : 'u'; el.style.setProperty('--rvd', `${Math.min(i, 5) * 90}ms`); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { const el = e.target as HTMLElement; el.classList.add('rv-in'); io.unobserve(el); setTimeout(() => { delete el.dataset.rv; el.classList.remove('rv-in'); el.style.removeProperty('--rvd'); }, 1700); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(el => io.observe(el));
    const cards = Array.from(root.querySelectorAll<HTMLElement>('#work .grid > *, #certs .grid > *'));
    const move = (e: PointerEvent) => { const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-6px)`; };
    const leave = (e: Event) => { (e.currentTarget as HTMLElement).style.transform = ''; };
    if (window.matchMedia('(pointer: fine)').matches) cards.forEach(c => { c.classList.add('tilt'); c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave); });
    cleanup = () => { io.disconnect(); cards.forEach(c => { c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); }); };
    }, firstRun.current ? 0 : 750);
    firstRun.current = false;
    return () => { clearTimeout(timer); cleanup(); };
  }, [route]);

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />
      <div ref={glowRef} className="fx-glow" aria-hidden="true" />
      <div ref={ringRef} className="fx-ring" aria-hidden="true" />
      <div ref={barRef} className="fx-bar" aria-hidden="true" />
    </>
  );
};

const Hero = () => {
  const p = new URLSearchParams(window.location.search).get('p') || '1';
  const photo = PHOTOS[p] || PHOTOS['1'];
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const py = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -70]);
  const ty = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 40]);
  return (
  <header className="relative pt-24 pb-16 overflow-hidden">
    <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#5b6cff] opacity-30 blur-[120px]"></div>
    <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#2de2c5] opacity-15 blur-[120px]"></div>
    <div className="relative max-w-6xl mx-auto px-5 grid md:grid-cols-12 gap-8 items-center">
      <motion.div style={{ y: ty }} className="md:col-span-7 order-2 md:order-1">
        <div className="inline-flex items-center gap-2 text-[11px] md:text-xs font-bold uppercase tracking-[0.2em] border border-cream/20 rounded-full px-4 py-2 mb-6"><span className="w-2 h-2 rounded-full bg-coral"></span> Technical Solutions Engineer · Founder of Et3alem</div>
        <h1 className="font-sans font-extrabold tracking-tighter leading-[0.9] text-6xl md:text-[9rem] uppercase"><SplitWord text="Ahmed" delay={0.15} /><br /><SplitWord text="Gamal" delay={0.5} className="text-coral" /></h1>
        <div className="text-4xl md:text-5xl font-bold mt-2 mb-1 text-left" dir="rtl">أحمد جمال</div><div className="text-xl text-coral font-bold mb-6 text-left" dir="rtl">مهندس حلول تقنية</div>
        <p className="text-base md:text-lg text-cream/80 max-w-xl leading-relaxed mb-4"><span className="font-extrabold text-cream tracking-widest">AHMEDGAMAL</span>, founder of Et3alem, an Arabic learning platform for commerce students. I research and simplify AI, make explainer videos, and turn hard subjects into study material people can use.</p>
        <p className="text-base md:text-lg text-cream/70 max-w-xl leading-relaxed mb-5">Ambitious, always learning, and I build in public so you can open my work and judge it yourself.</p>
        <p className="text-xl md:text-2xl text-coral font-bold max-w-xl leading-snug">Knowledge is the strongest tool for change.</p>
        <p className="text-xl md:text-2xl text-coral font-bold max-w-xl leading-snug mb-8" dir="rtl">أؤمن أن المعرفة هي أقوى أدوات التغيير.</p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="bg-coral text-ink px-7 py-4 rounded-xl font-extrabold flex items-center gap-2">See my work <ArrowRight size={18} /></a>
          <a href="https://wa.me/201101377014" className="border border-cream/30 px-7 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-cream/10"><MessageCircle size={18} /> WhatsApp</a>
        </div>
      </motion.div>
      <motion.div style={{ y: py }} className="md:col-span-5 order-1 md:order-2 relative">
        <motion.img src={photo} alt="Ahmed Gamal" initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)', scale: 1.15 }} animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }} transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1], delay: 0.2 }} className="w-full h-[250px] md:h-[620px] object-cover object-top rounded-3xl border border-coral/40 shadow-2xl shadow-[#5b6cff]/30" />
      </motion.div>
    </div>
  </header>
  );
};
const Marquee = () => (
  <div className="bg-cream text-[#070b1d] py-4 overflow-hidden border-y-2 border-cream/20">
    <div className="marquee">
      {[0,1].map(k => (
        <div key={k} className="flex gap-10 pr-10 whitespace-nowrap font-sans font-extrabold tracking-tighter text-3xl">
          {['ARABIC EDUCATIONAL CONTENT','EXPLAINER VIDEOS','LEARNING PLATFORM','BOOK DESIGN','EXCEL ANALYSIS','STUDY MATERIALS'].map(t => (
            <span key={t+k} className="flex items-center gap-10">{t}<span className="text-[#2de2c5]">✦</span></span>
          ))}
        </div>
      ))}
    </div>
  </div>
);


const CHAPTERS = [
  { n: 1, title: 'Meaning and Scope of Economic Development', ar: 'معنى التنمية الاقتصادية ونطاقها', from: 4, to: 45, q: 94 },
  { n: 2, title: 'Measurement of Economic Development', ar: 'قياس التنمية الاقتصادية', from: 46, to: 86, q: 60 },
  { n: 3, title: 'Theories of Economic Development (concise)', ar: 'نظريات التنمية الاقتصادية، نسخة مركزة', from: 87, to: 103, q: 11 },
  { n: 4, title: 'Theories of Economic Development (exam depth)', ar: 'نظريات التنمية الاقتصادية، بعمق الامتحان', from: 104, to: 135, q: 40 },
  { n: 5, title: 'Factors of Economic Development', ar: 'عوامل التنمية الاقتصادية', from: 136, to: 168, q: 30 },
  { n: 6, title: 'Obstacles to Economic Development', ar: 'معوقات التنمية الاقتصادية', from: 169, to: 190, q: 30 },
  { n: 7, title: 'Sustainable Development', ar: 'التنمية المستدامة', from: 191, to: 213, q: 30 },
];
const TOTAL_PAGES = 213;
const pg = (n: number) => `/book/pages/${String(n).padStart(3, '0')}.jpg`;

const BookReader = ({ start, onClose }: { start: number; onClose: () => void }) => {
  const [current, setCurrent] = useState(start);
  const refs = useRef<Record<number, HTMLDivElement | null>>({});
  const chapterOf = (p: number) => CHAPTERS.find(c => p >= c.from && p <= c.to);
  const go = (p: number) => refs.current[p]?.scrollIntoView({ behavior: 'auto', block: 'start' });
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    setTimeout(() => go(start), 50);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.p)); });
    }, { threshold: 0.5 });
    (Object.values(refs.current) as (HTMLDivElement | null)[]).forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const ch = chapterOf(current);
  return (
    <div className="fixed inset-0 z-[200] bg-ink/95 text-ink flex flex-col">
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-cream border-b-2 border-cream/20">
        <div className="min-w-0">
          <div className="font-sans font-extrabold tracking-tighter text-xl leading-none truncate">ECONOMIC DEVELOPMENT</div>
          <div className="text-xs font-bold text-cream/60 truncate">{ch ? `Chapter ${ch.n}: ${ch.title}` : current === 1 ? 'Cover' : 'Index'} · Page {current} / {TOTAL_PAGES}</div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a href="/book/economic-development.pdf" download className="hidden sm:inline-block text-xs font-bold border-2 border-cream/20 rounded-full px-4 py-2 hover:bg-[#2de2c5]/20">Download PDF</a>
          <button onClick={onClose} aria-label="Close reader" className="bg-cream text-[#070b1d] rounded-full w-10 h-10 flex items-center justify-center"><X size={20} /></button>
        </div>
      </div>
      <div className="flex flex-1 min-h-0">
        <aside className="hidden md:block w-72 shrink-0 overflow-y-auto bg-cream border-r-2 border-cream/20 p-4 space-y-2">
          <button onClick={() => go(1)} className="w-full text-left text-sm font-bold px-3 py-2 rounded-lg hover:bg-[#2de2c5]/20">Cover</button>
          <button onClick={() => go(2)} className="w-full text-left text-sm font-bold px-3 py-2 rounded-lg hover:bg-[#2de2c5]/20">Index (p. 2)</button>
          {CHAPTERS.map(c => (
            <button key={c.n} onClick={() => go(c.from)} className={`w-full text-left px-3 py-2 rounded-lg border-2 ${ch?.n === c.n ? 'border-cream/20 bg-[#2de2c5]' : 'border-transparent hover:bg-ink/5'}`}>
              <div className="text-xs font-black uppercase tracking-widest text-coral">Chapter {c.n} · pp. {c.from}-{c.to}</div>
              <div className="text-sm font-bold leading-snug">{c.title}</div>
              <div className="text-xs text-cream/60">{c.q} questions</div>
            </button>
          ))}
        </aside>
        <div className="flex-1 overflow-y-auto px-3 py-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map(p => (
              <div key={p} data-p={p} ref={el => { refs.current[p] = el; }} className="bg-[#0b1129] shadow-2xl" style={{ aspectRatio: '595 / 842' }}>
                <img src={pg(p)} alt={`Page ${p}`} loading="lazy" className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="md:hidden flex gap-2 overflow-x-auto bg-cream border-t-2 border-cream/20 p-2">
        {CHAPTERS.map(c => (
          <button key={c.n} onClick={() => go(c.from)} className={`shrink-0 px-3 py-2 rounded-full border-2 border-cream/20 text-xs font-bold ${ch?.n === c.n ? 'bg-[#2de2c5]' : ''}`}>Ch {c.n}</button>
        ))}
      </div>
    </div>
  );
};

const BookFeature = () => {
  const [open, setOpen] = useState<number | null>(typeof window !== 'undefined' && window.location.hash === '#read' ? 50 : null);
  return (
    <section id="book" className="py-20 bg-[#120e1c] text-cream border-b-2 border-cream/20">
      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-6 relative h-[420px] md:h-[520px]">
          {[[1, '-6deg', 'left-0 top-8 z-30'], [50, '4deg', 'left-24 md:left-36 top-0 z-20'], [120, '11deg', 'left-44 md:left-64 top-12 z-10']].map(([p, r, pos]) => (
            <button key={String(p)} onClick={() => setOpen(Number(p))} className={`absolute ${pos} w-[52%] shadow-2xl border-2 border-cream/20 rounded-md overflow-hidden hover:-translate-y-2 transition-transform bg-[#0b1129]`} style={{ transform: `rotate(${r})` }}>
              <img src={pg(Number(p))} alt={`Book page ${p}`} className="w-full" />
            </button>
          ))}
        </div>
        <div className="md:col-span-6">
          <Sticker color="bg-[#2de2c5]" className="text-ink mb-4">Featured project · Book</Sticker>
          <h2 className="font-sans font-extrabold tracking-tighter text-4xl md:text-7xl leading-[0.92] mb-2">ECONOMIC DEVELOPMENT</h2>
          <p className="font-serif italic text-3xl text-[#2de2c5] mb-5">التنمية الاقتصادية، الكتاب الكامل</p>
          <p className="text-cream/85 text-lg leading-relaxed mb-6 max-w-xl">
            A complete lecture-notes and question-bank book that I prepared: the course organised into 7 chapters, in English with Arabic explanations, with a solved question bank after each chapter.
          </p>
          <div className="grid grid-cols-3 gap-4 mb-8 max-w-md">
            {[[`${TOTAL_PAGES}`, 'pages'], ['7', 'chapters'], ['295', 'solved questions']].map(([n, l]) => (
              <div key={l} className="border-l-4 border-[#2de2c5] pl-3"><div className="font-sans font-extrabold tracking-tighter text-5xl leading-none">{n}</div><div className="text-[11px] font-bold uppercase tracking-widest text-cream/70">{l}</div></div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => setOpen(1)} className="bg-[#2de2c5] text-ink px-7 py-4 rounded-full font-black flex items-center gap-2 hover:bg-[#0b1129] transition-colors"><BookOpen size={18} /> Read the book here</button>
            <a href="/book/economic-development.pdf" download className="border-2 border-cream px-7 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-cream hover:text-ink transition-colors">Download PDF</a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 mt-14">
        <div className="text-xs font-black uppercase tracking-widest text-cream/60 mb-4">Open a chapter</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {CHAPTERS.map(c => (
            <button key={c.n} onClick={() => setOpen(c.from)} className="text-left border-2 border-cream/25 rounded-xl p-4 hover:border-[#2de2c5] transition-colors">
              <div className="text-xs font-black uppercase tracking-widest text-[#2de2c5]">Chapter {c.n} · pp. {c.from}-{c.to}</div>
              <div className="font-bold leading-snug mt-1">{c.title}</div>
              <div className="text-xs text-cream/60 mt-1">{c.q} solved questions</div>
            </button>
          ))}
        </div>
      </div>
      {open !== null && <BookReader start={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

const About = () => (
  <section id="about" className="py-14 md:py-24 max-w-6xl mx-auto px-5 grid md:grid-cols-12 gap-10">
    <div className="md:col-span-7">
      <img src="/images/me/bw-seated.jpg" alt="Ahmed Gamal" className="md:hidden w-full h-80 object-cover object-top rounded-2xl mb-8 grayscale" />
      <h2 className="font-sans font-extrabold tracking-tighter text-5xl md:text-8xl leading-[0.9] mb-8">DRIVEN BY <span className="font-serif italic text-coral normal-case">knowledge</span></h2>
      <p className="text-lg leading-relaxed text-cream/80 max-w-xl mb-5">
        <span className="font-extrabold text-cream tracking-widest">AHMEDGAMAL</span>, founder of Et3alem, an Arabic learning platform for commerce students. I research and simplify AI, make explainer videos, and turn hard subjects into study material people can use, like a 213-page Economic Development book with 295 solved questions.
      </p>
      <p className="text-lg leading-relaxed text-cream/80 max-w-xl mb-5">
        I've never treated study and work as separate things. I'm a third-year Commerce student at Assiut University, I spent three years running tutoring centers and libraries, I manage a restaurant today, and I keep a small shop going in my village. Each of them taught me the same lesson: people respond to someone who shows up, explains clearly and keeps going.
      </p>
      <p className="text-lg leading-relaxed text-cream/80 max-w-xl mb-5">
        I'm ambitious and always learning, and I build in public so you can open my work, read it and judge it yourself. I don't settle for "good enough" when someone is going to depend on it.
      </p>
      <p className="text-2xl leading-relaxed text-coral max-w-xl font-bold">Knowledge is the strongest tool for change.</p>
      <p className="text-2xl leading-relaxed text-coral max-w-xl font-bold mt-1" dir="rtl">أؤمن أن المعرفة هي أقوى أدوات التغيير.</p>
    </div>
    <div className="md:col-span-5">
      <img src="/images/me/bw-seated.jpg" alt="Ahmed Gamal" className="hidden md:block w-full h-[360px] object-cover object-top rounded-2xl mb-6 border border-coral/30" />
      <div className="border-2 border-dashed border-cream/20 bg-[#141d45] rounded-2xl p-6 rotate-1 shadow-none">
        <div className="text-xs font-black uppercase tracking-widest mb-2">Featured project</div>
        <div className="font-sans font-extrabold tracking-tighter text-4xl mb-2">ET3ALEM <span className="font-sans">(اتعلم)</span></div>
        <p className="text-sm leading-relaxed mb-4">A learning platform for commerce students: video lectures, study materials, and academic terms. Designed, built and maintained by me.</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {['React','TypeScript','Firebase','AI-assisted build'].map(t => <span key={t} className="text-[10px] font-black uppercase px-2 py-1 border-2 border-cream/20 rounded-md bg-[#0b1129]">{t}</span>)}
        </div>
        <a href="https://atallm.vercel.app" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-cream text-[#070b1d] px-5 py-3 rounded-full text-sm font-bold">Visit the platform <ExternalLink size={14} /></a>
      </div>
    </div>
  </section>
);

const RAHAB_BOOKS = [
  { id: 'b1', title: 'أُؤَسِّسُ الْقِرَاءَةَ', level: 'Level 1', pages: 83 },
  { id: 'b2', title: 'أَتَعَلَّمُ الْحُرُوفَ', level: 'Preparatory level', pages: 69 },
];
const RAHAB_PREVIEW = 12;
const RahabReader = ({ book, onClose }: { book: typeof RAHAB_BOOKS[number]; onClose: () => void }) => {
  useEffect(() => { document.body.style.overflow = 'hidden'; const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', k); }; }, []);
  return (
    <div className="fixed inset-0 z-[200] bg-[#070b1d]/97 text-cream flex flex-col">
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0d1330] border-b border-cream/15">
        <div className="min-w-0"><div className="font-sans font-extrabold text-xl leading-none truncate" dir="rtl">رَحَابُ الْبَيَانِ · {book.title}</div><div className="text-xs text-cream/60 mt-1">Preview: first {RAHAB_PREVIEW} of {book.pages} pages</div></div>
        <button onClick={onClose} aria-label="Close reader" className="bg-cream text-[#070b1d] rounded-full w-10 h-10 flex items-center justify-center shrink-0"><X size={20} /></button>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {Array.from({ length: RAHAB_PREVIEW }, (_, i) => i + 1).map(p => (
            <div key={p} className="bg-[#0b1129] shadow-2xl rounded-lg overflow-hidden" style={{ aspectRatio: '595 / 842' }}><img src={`/rahab/${book.id}/p-${String(p).padStart(2, '0')}.jpg`} alt={`Page ${p}`} loading="lazy" className="w-full h-full object-contain" /></div>
          ))}
          <div className="rounded-2xl border border-coral/40 bg-[#0d1330] p-6 text-center">
            <div className="font-sans font-extrabold text-2xl mb-2">Want the full book?</div>
            <p className="text-cream/75 mb-5">The complete {book.pages}-page book is listed for sale.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="https://nafezly.com/service/108106" target="_blank" rel="noopener noreferrer" className="bg-coral text-[#070b1d] px-6 py-3 rounded-xl font-extrabold inline-flex items-center gap-2">Nafezly <ExternalLink size={16} /></a>
              <a href="https://kafiil.com/service/248542" target="_blank" rel="noopener noreferrer" className="border border-cream/30 px-6 py-3 rounded-xl font-bold inline-flex items-center gap-2">Kafiil <ExternalLink size={16} /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RahabBooks = () => {
  const [open, setOpen] = useState<string | null>(null);
  const book = RAHAB_BOOKS.find(b => b.id === open);
  return (
    <section id="rahab" className="py-14 md:py-24 max-w-6xl mx-auto px-5">
      <div className="text-[11px] font-black uppercase tracking-[0.25em] text-coral mb-3">Published product · Children's books</div>
      <h2 className="font-sans font-extrabold tracking-tighter text-5xl md:text-7xl leading-[0.9] mb-4">RAHAB <span className="font-serif italic text-coral normal-case">Al-Bayan</span></h2>
      <p className="text-cream/75 text-base md:text-lg max-w-2xl mb-10">Illustrated Arabic reading books for children, designed and produced by me from lettering to print-ready PDF. Open the first pages and read.</p>
      <div className="grid sm:grid-cols-2 gap-8">
        {RAHAB_BOOKS.map(b => (
          <article key={b.id} data-rv className="rounded-3xl border border-cream/15 bg-[#0b1129] overflow-hidden shadow-xl shadow-[#5b6cff]/10 flex flex-col sm:flex-row">
            <img src={`/rahab/${b.id}/p-01.jpg`} alt={b.title} loading="lazy" className="w-full h-72 sm:h-auto sm:w-44 object-cover object-top" />
            <div className="p-6 flex flex-col">
              <div className="text-[11px] font-black uppercase tracking-[0.25em] text-coral mb-2">{b.level} · {b.pages} pages</div>
              <h3 className="font-sans font-extrabold text-3xl leading-tight mb-4" dir="rtl">{b.title}</h3>
              <button onClick={() => setOpen(b.id)} className="mt-auto self-start bg-coral text-[#070b1d] px-6 py-3 rounded-xl font-extrabold inline-flex items-center gap-2"><BookOpen size={18} /> Read the first pages</button>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-14">
        <div className="text-xs font-black uppercase tracking-widest text-coral mb-4">Level 1 is listed for sale</div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[['Nafezly','https://nafezly.com/service/108106','/rahab/listings/nafezly-page.jpg'],['Kafiil','https://kafiil.com/service/248542','/rahab/listings/kafiil-page.jpg']].map(([n,h,im]) => (
            <a key={n} href={h} target="_blank" rel="noopener noreferrer" data-rv className="group block rounded-2xl overflow-hidden border border-cream/15 bg-[#0b1129] hover:border-coral/50 transition-colors">
              <img src={im} alt={`${n} listing`} loading="lazy" className="w-full h-auto" />
              <div className="px-5 py-4 flex items-center justify-between font-bold"><span>View on {n}</span><ExternalLink size={16} className="text-coral" /></div>
            </a>
          ))}
        </div>
      </div>
      {book && <RahabReader book={book} onClose={() => setOpen(null)} />}
    </section>
  );
};

const Et3alemStrip = () => (
  <section className="max-w-6xl mx-auto px-5 pb-20">
    <img src="/images/me/et3alem-banner.jpg" alt="Ahmed Gamal, founder of Et3alem" className="w-full rounded-2xl border border-coral/30 shadow-2xl shadow-[#5b6cff]/20" />
  </section>
);

const slugOf = (t: string) => t.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FEATURED = ['Et3alem Platform UI Design (اتعلم)', 'Mind Map Design (تصميم الخرائط الذهنية)', 'Sales and Profitability Analysis - Excel (تحليل مبيعات وربحية)', 'Intermediate Accounting Study Notes (مذكرة المحاسبة المتوسطة)', 'Database Project (مشروع قاعدة البيانات)'];
const STORY_PROJECTS = [...PROJECTS.filter(p => FEATURED.includes(p.title)).sort((a,b)=>FEATURED.indexOf(a.title)-FEATURED.indexOf(b.title)), ...PROJECTS.filter(p => p.image && !FEATURED.includes(p.title)), ...PROJECTS.filter(p => !p.image)];
const LIVE = PROJECTS.filter(p => !p.image);

const useRoute = () => {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => { const f = () => setHash(window.location.hash); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  return hash;
};

const Work = () => {
  const feat = FEATURED.map(t => PROJECTS.find(p => p.title === t)!).filter(Boolean);
  const more = STORY_PROJECTS.filter(p => p.image && !FEATURED.includes(p.title));
  return (
    <section id="work" className="py-14 md:py-24 border-y border-cream/10">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="font-sans font-extrabold tracking-tighter text-5xl md:text-8xl leading-[0.9] mb-3">REAL WORK, <span className="font-serif italic text-coral normal-case">not claims</span></h2>
        <p className="mb-10 md:mb-14 text-cream/70 text-base md:text-lg">Every project, with its own story page. The first five are where I'd start.</p>
        <div className="space-y-14 md:space-y-24">
          {feat.map((p, i) => (
            <a key={p.title} href={`#/work/${slugOf(p.title)}`} className={`group grid md:grid-cols-12 gap-8 items-center ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <div className="md:col-span-7 relative overflow-hidden rounded-3xl border border-cream/15 bg-[#0b1129] shadow-2xl shadow-[#5b6cff]/20">
                <img src={p.image} alt={p.title} loading="lazy" className="w-full h-auto md:h-[440px] object-contain md:object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                <span className="absolute top-4 left-4 font-sans font-extrabold text-5xl text-cream/90 mix-blend-difference">0{i + 1}</span>
              </div>
              <div className="md:col-span-5">
                <div className="text-[11px] font-black uppercase tracking-[0.25em] text-coral mb-3">{p.tag}</div>
                <h3 className="font-sans font-extrabold tracking-tight text-3xl md:text-4xl leading-tight mb-4">{p.title}</h3>
                <p className="text-cream/70 leading-relaxed mb-6">{p.description}</p>
                <span className="inline-flex items-center gap-2 font-bold text-coral border-b border-coral/40 pb-1 group-hover:gap-4 transition-all">Read the story <ArrowRight size={16} /></span>
              </div>
            </a>
          ))}
        </div>

        <h3 className="font-sans font-extrabold tracking-tighter text-4xl md:text-5xl mt-16 md:mt-28 mb-8">LIVE &amp; <span className="font-serif italic text-coral normal-case">online</span></h3>
        <div className="grid md:grid-cols-3 gap-6">
          {LIVE.map((p, i) => (
            <article key={p.title} className="bg-[#0b1129] border border-cream/15 rounded-2xl p-6 flex flex-col hover:border-coral/50 transition-colors">
              <div className="font-sans font-extrabold text-5xl mb-4" style={{ color: ['#2de2c5', '#ffb547', '#b9a6ff'][i % 3] }}>0{i + 1}</div>
              <div className="text-[11px] font-black uppercase tracking-[0.25em] text-cream/50 mb-2">{p.tag}</div>
              <h4 className="font-black text-xl leading-tight mb-2">{p.title}</h4>
              <p className="text-sm text-cream/70 leading-relaxed mb-4">{p.description}</p>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2">
                <a href={`#/work/${slugOf(p.title)}`} className="inline-flex items-center gap-2 font-bold text-sm text-coral hover:underline">Read the story <ArrowRight size={14} /></a>
                {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-sm text-cream/80 hover:text-coral">{p.linkLabel} <ExternalLink size={14} /></a>}
              </div>
            </article>
          ))}
        </div>

        <h3 className="font-sans font-extrabold tracking-tighter text-4xl md:text-5xl mt-16 md:mt-24 mb-8">ALL THE <span className="font-serif italic text-coral normal-case">rest</span></h3>
        <div className="grid md:grid-cols-2 gap-8">
          {more.map((p, i) => (
            <a key={p.title} href={`#/work/${slugOf(p.title)}`} data-rv className="group block rounded-3xl overflow-hidden border border-cream/15 bg-[#0b1129] hover:border-coral/50 transition-colors shadow-xl shadow-[#5b6cff]/10">
              <div className="overflow-hidden bg-[#0d1330]"><img src={p.image} alt={p.title} loading="lazy" className="w-full h-auto md:h-80 object-contain md:object-cover object-top group-hover:scale-105 transition-transform duration-700" /></div>
              <div className="p-7">
                <div className="flex items-center justify-between mb-3"><span className="text-[11px] font-black uppercase tracking-[0.25em] text-coral">{p.tag}</span><span className="font-sans font-extrabold text-2xl text-cream/30">0{FEATURED.length + i + 1}</span></div>
                <h4 className="font-sans font-extrabold text-2xl leading-tight mb-3">{p.title}</h4>
                <p className="text-cream/70 leading-relaxed mb-5">{p.description}</p>
                <span className="inline-flex items-center gap-2 font-bold text-coral group-hover:gap-4 transition-all">Read the story <ArrowRight size={16} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

const StoryPage = ({ slug }: { slug: string }) => {
  const idx = STORY_PROJECTS.findIndex(p => slugOf(p.title) === slug);
  const p = STORY_PROJECTS[idx];
  const next = STORY_PROJECTS[(idx + 1) % STORY_PROJECTS.length];
  useEffect(() => { window.scrollTo(0, 0); }, [slug]);
  if (!p) return null;
  const ar = (p.title.match(/\((.*?)\)/) || [])[1];
  const en = p.title.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  return (
    <motion.main key={slug} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} className="pt-28 pb-24 max-w-5xl mx-auto px-5 min-h-screen">
      <a href="#work" className="inline-flex items-center gap-2 text-sm font-bold text-cream/70 hover:text-coral mb-10"><ArrowRight size={16} className="rotate-180" /> All work</a>
      <div className="text-[11px] font-black uppercase tracking-[0.25em] text-coral mb-4">{p.tag}</div>
      <h1 className="font-sans font-extrabold tracking-tighter text-4xl md:text-7xl leading-[0.95] mb-3">{en}</h1>
      {ar && <div className="text-3xl md:text-4xl font-bold text-cream/70 mb-10" dir="rtl">{ar}</div>}
      {p.image ? <motion.img initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.1, ease: [0.7, 0, 0.2, 1], delay: 0.2 }} src={p.image} alt={en} className="w-full max-h-[720px] object-contain rounded-3xl border border-cream/15 bg-[#0b1129] mb-12" /> : p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-coral text-[#070b1d] px-6 py-3 rounded-full font-bold mb-12">{p.linkLabel} <ExternalLink size={16} /></a>}
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="text-xs font-black uppercase tracking-widest text-coral mb-3">What it is</div>
          <p className="text-xl leading-relaxed text-cream/85">{p.description}</p>
        </div>
        {(p.bullets || []).length > 0 && <div className="md:col-span-7">
          <div className="text-xs font-black uppercase tracking-widest text-coral mb-3">What I did</div>
          <ul className="space-y-4">{(p.bullets || []).map((b, i) => <li key={b} className="flex gap-4 text-lg leading-relaxed text-cream/85"><span className="font-sans font-extrabold text-coral">0{i + 1}</span><span>{b}</span></li>)}</ul>
        </div>}
      </div>
      {p.gallery && <div className="mt-12"><div className="text-xs font-black uppercase tracking-widest text-coral mb-4">Inside the book</div><div className="grid grid-cols-2 md:grid-cols-3 gap-4">{p.gallery.map(g => <img key={g} src={g} alt="" loading="lazy" className="w-full rounded-xl border border-cream/15 bg-[#0b1129]" />)}</div></div>}
      {p.link && p.image && !p.link.startsWith('/') && <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 bg-coral text-[#070b1d] px-6 py-3 rounded-full font-bold">{p.linkLabel} <ExternalLink size={16} /></a>}
      <a href={`#/work/${slugOf(next.title)}`} className="mt-20 flex items-center justify-between border-t border-cream/15 pt-8 group">
        <span><span className="block text-xs font-black uppercase tracking-widest text-cream/50 mb-1">Next project</span><span className="font-sans font-extrabold text-2xl md:text-3xl group-hover:text-coral transition-colors">{next.title.replace(/\s*\(.*?\)\s*/g, ' ').trim()}</span></span>
        <ArrowRight size={32} className="text-coral group-hover:translate-x-2 transition-transform" />
      </a>
    </motion.main>
  );
};

const Skills = () => (
  <section className="py-20 max-w-6xl mx-auto px-5">
    <h2 className="font-sans font-extrabold tracking-tighter text-5xl md:text-6xl mb-8">TOOLS &amp; SKILLS I <span className="font-serif italic text-coral normal-case">actually</span> USE</h2>
    <div className="flex flex-wrap gap-3">
      {SKILLS.map((k, i) => (
        <span key={k} className="px-4 py-2 rounded-full border-2 border-cream/20 font-bold text-sm text-[#070b1d]" style={{ background: ['#2de2c5','#ffb547','#b9a6ff','#f4efe4'][i % 4] }}>{k}</span>
      ))}
    </div>
  </section>
);

const Certs = () => (
  <section id="certs" className="py-20 bg-cream text-[#070b1d]">
    <div className="max-w-6xl mx-auto px-5">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <h2 className="font-sans font-extrabold tracking-tighter text-4xl md:text-7xl leading-[0.9]">CERTIFICATES</h2>
        <p className="text-sm text-[#070b1d]/60 max-w-xs">{CERTIFICATES.length} certificates. Claude Academy ones can be verified online.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CERTIFICATES.map((c, i) => (
          <div key={c.title} className="flex flex-col bg-white rounded-2xl p-6 border border-[#070b1d]/10 shadow-sm hover:-translate-y-1 hover:shadow-xl transition">
            <div className="flex items-center justify-between mb-8">
              <span className="w-11 h-11 rounded-full bg-[#070b1d] text-[#2de2c5] flex items-center justify-center"><BadgeCheck size={22} /></span>
              <span className="font-sans font-extrabold text-3xl text-[#070b1d]/15">0{i + 1}</span>
            </div>
            <p className="text-[11px] uppercase tracking-widest font-bold text-[#0a7f6f] mb-2">{c.issuer}</p>
            <h3 className="font-extrabold text-xl leading-tight mb-3">{c.title}</h3>
            <p className="text-sm text-[#070b1d]/60 mb-5">{c.detail}</p>
            {c.link ? <a href={c.link} target="_blank" rel="noopener noreferrer" className="mt-auto text-sm font-bold inline-flex items-center gap-1 underline underline-offset-4">Verify online <ExternalLink size={12} /></a> : <span className="mt-auto" />}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CvSection = () => (
  <section id="cv" className="py-14 md:py-24 max-w-6xl mx-auto px-5">
    <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
      <div className="md:col-span-5">
        <h2 className="font-sans font-extrabold tracking-tighter text-5xl md:text-7xl leading-[0.9] mb-5">MY <span className="font-serif italic text-coral normal-case">CV</span></h2>
        <p className="text-cream/75 text-base md:text-lg leading-relaxed mb-3">One page: education, experience, projects and skills. Based in Minya &amp; Assiut, Egypt.</p>
        <div className="flex flex-wrap gap-3">
          <a href="/cv/Ahmed-Gamal-CV.pdf" download className="bg-coral text-[#070b1d] px-6 py-3 rounded-xl font-extrabold flex items-center gap-2"><Download size={18} /> Download CV</a>
          <a href="/cv/Ahmed-Gamal-CV.pdf" target="_blank" rel="noopener noreferrer" className="border border-cream/30 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cream/10"><ExternalLink size={16} /> Open PDF</a>
          <a href="https://www.linkedin.com/in/ahmed-gamal-900161452/" target="_blank" rel="noopener noreferrer" className="border border-cream/30 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-cream/10"><Linkedin size={16} /> LinkedIn</a>
        </div>
      </div>
      <a href="/cv/Ahmed-Gamal-CV.pdf" target="_blank" rel="noopener noreferrer" data-rv className="md:col-span-7 block rounded-2xl overflow-hidden border border-cream/15 bg-white shadow-2xl shadow-[#5b6cff]/20">
        <img src="/cv/cv-page-1.jpg" alt="Ahmed Gamal CV" loading="lazy" className="w-full h-auto" />
      </a>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 bg-coral text-ink border-y-2 border-ink/20">
    <div className="max-w-6xl mx-auto px-5">
      <h2 className="font-sans font-extrabold tracking-tighter text-7xl md:text-[11vw] leading-[0.85] mb-8">LET'S BUILD<br />SOMETHING <span className="font-serif italic normal-case text-[#070b1d]/60">real</span></h2>
      <p className="text-lg max-w-xl mb-8">Tell me what content or design work you need. WhatsApp is the fastest way to reach me.</p>
      <div className="flex flex-wrap gap-3">
        <a href="https://wa.me/201101377014?text=Hello%20Ahmed,%20I%20saw%20your%20portfolio%20and%20I%20would%20like%20to%20discuss%20a%20project" className="bg-ink text-cream px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-colors"><MessageCircle size={18} /> WhatsApp</a>
        <a href="mailto:ahmedgamalahmed159@gmail.com" className="bg-ink text-cream px-8 py-4 rounded-full font-bold flex items-center gap-2"><Mail size={18} /> Email</a>
        <a href="tel:+201101377014" className="border-2 border-ink px-8 py-4 rounded-full font-bold flex items-center gap-2"><Phone size={18} /> Call</a>
        <a href="https://www.linkedin.com/in/ahmed-gamal-900161452/" target="_blank" rel="noopener noreferrer" className="border-2 border-ink px-8 py-4 rounded-full font-bold flex items-center gap-2"><Linkedin size={18} /> LinkedIn</a>
        <a href="/cv/Ahmed-Gamal-CV.pdf" download className="bg-ink text-cream px-8 py-4 rounded-full font-bold flex items-center gap-2"><Download size={18} /> Download CV</a>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 gap-x-10 gap-y-3 max-w-2xl text-base font-bold">
        <a href="tel:+201101377014" className="flex items-center gap-2 hover:underline"><Phone size={16} /> +20 110 137 7014</a>
        <a href="mailto:ahmedgamalahmed159@gmail.com" className="flex items-center gap-2 hover:underline break-all"><Mail size={16} /> ahmedgamalahmed159@gmail.com</a>
        <a href="https://www.facebook.com/share/1CzAuwC9S8/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline"><ExternalLink size={16} /> Et3alem on Facebook</a>
        <a href="https://www.youtube.com/@Et3alem-i4v" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline"><Youtube size={16} /> Et3alem on YouTube</a>
        <a href="https://atallm.vercel.app" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline"><ExternalLink size={16} /> atallm.vercel.app</a>
        <span className="flex items-center gap-2"><MapPin size={16} /> Minya &amp; Assiut, Egypt</span>
        <a href="https://www.facebook.com/share/1D816Fub8W/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:underline"><ExternalLink size={16} /> Ahmed on Facebook</a>
      </div>
    </div>
  </section>
);

const STOP = new Set('a an the and or but of to in on for with as at by from is are was were be been this that these those it its into than then so such can may not no which who whom what when where why how their there they them he she we you i also more most very each other any all some about over under between because while if do does did has have had will would should could'.split(' '));
const AR_STOP = new Set('في من على الى إلى عن مع هذا هذه ذلك التي الذي ان أن إن او أو ثم كل بعض ما لا هو هي هم كان كانت يكون تكون قد لم لن بين عند كما اذا إذا ده دي دا اللي مش'.split(' '));
const words = (s: string) => (s.toLowerCase().match(/[\p{L}\p{N}'’-]+/gu) || []);
const isStop = (w: string) => STOP.has(w) || AR_STOP.has(w) || w.length < 3;
const splitSentences = (t: string) => t.replace(/\s+/g, ' ').split(/(?<=[.!?؟])\s+/).map(s => s.trim()).filter(s => words(s).length >= 6);
const analyse = (text: string) => {
  const sents = splitSentences(text);
  const freq: Record<string, number> = {};
  sents.forEach(s => words(s).filter(w => !isStop(w)).forEach(w => { freq[w] = (freq[w] || 0) + 1; }));
  const scored = sents.map((s, i) => { const ws = words(s).filter(w => !isStop(w)); return { s, i, score: ws.reduce((a, w) => a + freq[w], 0) / Math.sqrt(ws.length || 1) }; });
  const summary = [...scored].sort((a, b) => b.score - a.score).slice(0, Math.min(3, scored.length)).sort((a, b) => a.i - b.i).map(x => x.s);
  const qs: { q: string; a: string; kind: string }[] = [];
  const defRe = /^(.{3,60}?)\s+(?:is|are|means|refers to|هو|هي|يعني|عبارة عن)\s+(.{12,})$/i;
  for (const { s } of scored) {
    const m = s.match(defRe);
    if (m && qs.length < 3) qs.push({ q: `What is ${m[1].replace(/^(the|a|an)\s+/i, '')}?`, a: s, kind: 'Definition' });
  }
  const used = new Set(qs.map(q => q.a));
  for (const { s } of [...scored].sort((a, b) => b.score - a.score)) {
    if (qs.length >= 5) break;
    if (used.has(s)) continue;
    const key = words(s).filter(w => !isStop(w)).sort((a, b) => ((freq[a] > 2 ? 1 : 0) - (freq[b] > 2 ? 1 : 0)) || (b.length - a.length))[0];
    if (!key) continue;
    const re = new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    qs.push({ q: s.replace(re, '________'), a: key, kind: 'Fill in the blank' });
  }
  return { summary, qs, count: sents.length };
};
const SAMPLE = `Traditional economics likes to present itself as a neutral science, close to physics. Development economics cannot do that: economic investigations cannot be considered separately from their institutional, social, and political contexts. When we call a country "underdeveloped" or a policy "better", we are already using an idea of what is good, which is a value judgment, not a number. Political economy is the study of elites and power: who decides and who benefits. Development economics is the study of broad improvement in living standards through economic, social, political and institutional mechanisms. Each layer adds a new question and does not cancel the one before it.`;

const StudyLab = () => {
  const [text, setText] = useState(SAMPLE);
  const reveal = new URLSearchParams(window.location.search).get('show') === '1';
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const r = analyse(text);
  return (
    <section id="lab" className="py-20 max-w-6xl mx-auto px-5">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-3">
        <h2 className="font-sans font-extrabold tracking-tighter text-4xl md:text-7xl leading-[0.9]">STUDY <span className="font-serif italic text-coral normal-case">helper</span></h2>
        <a href="#/work/study-helper" className="text-[11px] font-black uppercase tracking-widest border border-coral/50 text-coral rounded-full px-3 py-1 hover:bg-coral hover:text-[#070b1d] transition">Small tool · read the story →</a>
      </div>
      <p className="text-cream/70 max-w-2xl mb-3">A small automation tool I built to cut study-prep time. Paste lecture notes in English or Arabic, and in a second you get the key points and exam-style practice questions, ready to revise from.</p>
      <p className="text-xs text-cream/50 max-w-2xl mb-8">Honest label: this is a rule-based tool I built (word frequency and sentence patterns). It is not an AI language model, it runs in your browser, and nothing you paste is sent anywhere.</p>
      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {[['01','Paste your notes','/book/pages/008.jpg'],['02','Key points picked','/images/projects/p7.jpg'],['03','Practice questions','/images/projects/p11.jpg']].map(([n,t,img]) => (
          <div key={n} className="relative rounded-2xl overflow-hidden border border-cream/15 h-36 group">
            <img src={img} alt={t} className="absolute inset-0 w-full h-full object-cover object-top opacity-50 group-hover:opacity-70 transition" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b1d] via-[#070b1d]/50 to-transparent"></div>
            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3"><span className="font-sans font-extrabold text-3xl text-coral">{n}</span><span className="font-bold">{t}</span></div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-cream/60">Your notes</label>
          <textarea value={text} onChange={e => setText(e.target.value)} className="mt-2 w-full h-72 rounded-2xl bg-[#0d1330] border border-cream/20 p-4 text-sm leading-relaxed focus:outline-none focus:border-coral" />
          <div className="mt-2 text-xs text-cream/50">{r.count} sentences analysed · sample text from my Economic Development book</div>
        </div>
        <div className="space-y-5">
          <div className="rounded-2xl border border-cream/20 bg-[#0d1330] p-5">
            <div className="text-xs font-black uppercase tracking-widest text-coral mb-3">Key points</div>
            <ul className="space-y-3 text-sm leading-relaxed text-cream/85">{r.summary.map((s, i) => <li key={i} className="flex gap-3"><span className="text-coral font-black">{i + 1}</span><span>{s}</span></li>)}</ul>
          </div>
          <div className="rounded-2xl border border-cream/20 bg-[#0d1330] p-5">
            <div className="text-xs font-black uppercase tracking-widest text-coral mb-3">Practice questions</div>
            <ol className="space-y-4 text-sm leading-relaxed">
              {r.qs.map((q, i) => (
                <li key={i}>
                  <div className="text-[10px] uppercase tracking-widest text-cream/40 mb-1">{q.kind}</div>
                  <div className="text-cream/90">{i + 1}. {q.q}</div>
                  <button onClick={() => setOpen({ ...open, [i]: !open[i] })} className="mt-1 text-xs font-bold text-coral underline underline-offset-4">{open[i] || reveal ? 'Hide answer' : 'Show answer'}</button>
                  {(open[i] || reveal) && <div className="mt-1 rounded-lg bg-coral/10 border border-coral/30 px-3 py-2 text-cream/90">{q.a}</div>}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

const Intro = () => {
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = typeof window !== 'undefined' && sessionStorage.getItem('intro-seen') === '1' && new URLSearchParams(window.location.search).get('intro') !== '1';
  const [show, setShow] = useState(!reduce && !seen);
  const [n, setN] = useState(0);
  const close = () => { sessionStorage.setItem('intro-seen', '1'); setShow(false); };
  useEffect(() => {
    if (!show) return;
    const t0 = performance.now(); let raf = 0;
    const tick = () => { const p = Math.min(1, (performance.now() - t0) / 2300); setN(Math.round(p * 100)); if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(close, 450); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => { document.body.style.overflow = show ? 'hidden' : ''; }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" className="fixed inset-0 z-[100] bg-[#070b1d] flex flex-col items-center justify-center overflow-hidden" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }} initial={{ clipPath: 'inset(0 0 0% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }}>
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(91,108,255,0.28), transparent 60%)' }} />
          <motion.div initial={{ scale: 0.4, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }} className="relative w-20 h-20 rounded-2xl border-2 border-coral flex items-center justify-center font-sans font-extrabold text-3xl text-coral mb-8">AG</motion.div>
          <div className="relative overflow-hidden">
            <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }} className="font-sans font-extrabold tracking-tighter text-5xl md:text-8xl leading-none">AHMED <span className="text-coral">GAMAL</span></motion.div>
          </div>
          <div className="relative overflow-hidden mt-3">
            <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.8, ease: [0.2, 0.8, 0.2, 1] }} className="text-2xl md:text-3xl font-bold text-cream/80" dir="rtl">أحمد جمال · مهندس حلول تقنية</motion.div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="relative mt-3 text-[11px] font-black uppercase tracking-[0.3em] text-cream/60">Technical Solutions Engineer · Founder of Et3alem</motion.div>
          <div className="absolute bottom-10 left-8 right-8 flex items-end justify-between">
            <div className="font-sans font-extrabold text-5xl md:text-8xl text-cream/90 tabular-nums leading-none">{String(n).padStart(2, '0')}<span className="text-coral text-3xl">%</span></div>
            <button onClick={close} className="text-xs font-black uppercase tracking-widest border border-cream/30 rounded-full px-4 py-2 hover:bg-coral hover:text-[#070b1d] transition">Skip</button>
          </div>
          <div className="absolute bottom-0 left-0 h-1 bg-coral" style={{ width: n + '%' }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const hash = useRoute();
  const story = hash.startsWith('#/work/') ? hash.slice(7) : '';
  useEffect(() => {
    if (!story && hash.length > 1 && !hash.startsWith('#/')) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 700); return () => clearTimeout(t); }
  }, [story, hash]);
  if (new URLSearchParams(window.location.search).get("only") === "lab") return <div className="min-h-screen bg-[#070b1d] text-[#f4efe4]"><StudyLab /></div>;
  return (
    <div id="site" className="relative min-h-screen bg-[#070b1d] text-[#f4efe4]">
      <Intro />
      <FX route={story} />
      <div className="relative z-10">
      <Nav />
      <AnimatePresence mode="wait">
      {story ? <StoryPage {...{ key: story }} slug={story} /> : <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <Hero />
      <Marquee />
      <About />
      <Et3alemStrip />
      <BookFeature />
      <RahabBooks />
      <Work />
      <StudyLab />
      <Skills />
      <Certs />
      <CvSection />
      <Contact />
      </motion.div>}
      </AnimatePresence>
      <footer className="py-8 text-center text-xs font-bold uppercase tracking-[0.3em] text-cream/60">Ahmed Gamal · Minya &amp; Assiut · <a href="https://www.linkedin.com/in/ahmed-gamal-900161452/" target="_blank" rel="noopener noreferrer" className="hover:text-coral">LinkedIn</a> · <a href="/cv/Ahmed-Gamal-CV.pdf" download className="hover:text-coral">CV</a> · &copy; {new Date().getFullYear()}</footer>
      </div>
    </div>
  );
}
