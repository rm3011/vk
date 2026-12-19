import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Services.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    id: 'svc-01',
    index: '01',
    title: 'Video Editing',
    tagline: 'Narrative cuts that hold attention',
    description: 'Cinematic edits with pacing, rhythm, and clean transitions. Built for YouTube, brand films, and social reels.',
    tone: 'gold',
    duration: '02:40',
    format: '4K • 24fps',
    features: ['Color Grading', 'Sound Design', 'Multi-cam Sync'],
  },
  {
    id: 'svc-02',
    index: '02',
    title: 'Motion Graphics',
    tagline: 'Typography & shapes in motion',
    description: 'Dynamic lower thirds, kinetic text, and animated logos that give your brand a clean, modern visual identity.',
    tone: 'yellow',
    duration: '01:15',
    format: '1080p • 60fps',
    features: ['Kinetic Type', 'Logo Stings', 'Lower Thirds'],
  },
  {
    id: 'svc-03',
    index: '03',
    title: 'Visual Effects',
    tagline: 'Compositing & surreal frames',
    description: 'Seamless green screen keying, screen replacements, glow effects, and fire/cosmos atmosphere tuned to your grade.',
    tone: 'purple',
    duration: '03:05',
    format: '4K • HDR',
    features: ['Keying & Rotoscope', 'Particle FX', 'Light Wraps'],
  },
  {
    id: 'svc-04',
    index: '04',
    title: 'Content Creation',
    tagline: 'Full-scope creator support',
    description: 'From short-form hooks to full long-form production — editing, thumbnails, pacing, and delivery-ready exports.',
    tone: 'gold',
    duration: '00:58',
    format: '9:16 • 16:9',
    features: ['Short-Form Hooks', 'Thumbnail Art', 'Batch Delivery'],
  },
];

const IconArrow = () => (
  <svg className="svc-icon" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const IconPlay = () => (
  <svg className="svc-icon" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3.2 1.8v8.4L10 6z" />
  </svg>
);

export default function Services() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      });

      tl.fromTo(
        '.svc-ruler-line',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.85, ease: 'power4.inOut' },
        0
      )
        .fromTo('.svc-ruler-tc', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }, 0.25)
        .fromTo('.svc-eyebrow', { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.5 }, 0.2)
        .fromTo('.svc-title', { y: 40, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7 }, 0.3)
        .fromTo('.svc-sub', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0.5)
        .fromTo('.svc-card', { y: 32, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out' }, 0.6)
        .fromTo('.svc-card-bar', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, stagger: 0.1, duration: 0.5, ease: 'power4.inOut' }, 0.8);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="services" id="services" ref={rootRef}>
      <div className="services-stage">
        <div className="services-container">
          <div className="svc-ruler" aria-hidden="true">
            <span className="svc-ruler-tc">00:00:22:00</span>
            <span className="svc-ruler-line" />
          </div>

          <div className="svc-header">
            <p className="svc-eyebrow">SERVICES</p>
            <h2 className="svc-title">
              WHAT I <span>DELIVER</span>
            </h2>
            <p className="svc-sub">
              Every project is structured like a clean sequence — prepped, graded, and exported for impact.
            </p>
          </div>

          <div className="svc-grid">
            {SERVICES.map((svc) => (
              <article key={svc.id} className={`svc-card svc-card--${svc.tone}`}>
                <div className="svc-card-bar" aria-hidden="true" />

                <div className="svc-card-top">
                  <span className="svc-card-num">{svc.index}</span>
                  <span className="svc-card-meta">
                    {svc.duration} · {svc.format}
                  </span>
                </div>

                <h3 className="svc-card-title">{svc.title}</h3>
                <p className="svc-card-tag">{svc.tagline}</p>
                <p className="svc-card-desc">{svc.description}</p>

                <ul className="svc-card-features">
                  {svc.features.map((feat) => (
                    <li key={feat}>
                      <span className="svc-dot" aria-hidden="true" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="svc-card-foot">
                  <a href="#contact" className="svc-card-link">
                    Book this service
                    <IconArrow />
                  </a>
                  <span className="svc-card-play" aria-hidden="true">
                    <IconPlay />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}