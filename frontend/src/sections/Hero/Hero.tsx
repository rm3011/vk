import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';
import vkImg from '../../assets/vk.png';

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const TRACK_CLIPS = [
  {
    id: 'clip-1',
    label: 'ROLLING_SCENE_01.mp4',
    start: '0%',
    width: '24%',
    color: 'gold',
    frames: [
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=160&q=60',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=160&q=60',
    ],
  },
  {
    id: 'clip-2',
    label: 'HERO_PORTRAIT_CUT.mov',
    start: '26%',
    width: '36%',
    color: 'yellow',
    frames: [
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=160&q=60',
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=160&q=60',
    ],
  },
  {
    id: 'clip-3',
    label: 'ACTION_SEQUENCE_FINAL.mp4',
    start: '64%',
    width: '34%',
    color: 'gold',
    frames: [
      'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=160&q=60',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=160&q=60',
    ],
  },
];

// Gold/yellow carry the theme; purple appears on one FX layer only.
const FX_LAYERS = [
  { label: 'GOLD_NEBULA_GLOW', track: 'FX1', start: '6%', width: '40%', tone: 'gold' },
  { label: 'PURPLE_COSMOS_BLOOM', track: 'FX2', start: '22%', width: '30%', tone: 'purple' },
  { label: 'VK_TITLE_MATTE', track: 'FX3', start: '44%', width: '48%', tone: 'yellow' },
];

const BIN_ITEMS = [
  { name: 'ROLLING_SCENE_01.mp4', dur: '00:00:03:20', thumb: TRACK_CLIPS[0].frames[0] },
  { name: 'HERO_PORTRAIT_CUT.mov', dur: '00:00:05:10', thumb: TRACK_CLIPS[1].frames[0] },
  { name: 'ACTION_SEQUENCE_FINAL.mp4', dur: '00:00:05:02', thumb: TRACK_CLIPS[2].frames[0] },
  { name: 'GOLD_NEBULA_GLOW.aep', dur: 'Comp', thumb: null, fx: 'gold' },
  { name: 'PURPLE_COSMOS_BLOOM.aep', dur: 'Comp', thumb: null, fx: 'purple' },
];

const WORKSPACES = ['Assembly', 'Editing', 'Color', 'Effects', 'Audio'];
const TOOLS = [
  { key: 'V', name: 'Selection' },
  { key: 'C', name: 'Razor' },
  { key: 'Y', name: 'Slip' },
  { key: 'P', name: 'Pen' },
  { key: 'T', name: 'Type' },
];

const TIMELINE_SECONDS = 15;
const END_SECONDS = 14.5; // matches 00:00:14:12 @ 24fps

// Deterministic waveform + scope data (no Math.random so SSR / StrictMode stay stable)
const WAVE = Array.from({ length: 110 }, (_, i) => {
  const v =
    0.3 +
    0.7 * Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.17) + 0.35 * Math.sin(i * 1.9));
  return Math.min(1, v);
});

const SCOPE_HIGH = Array.from({ length: 49 }, (_, i) => {
  const y = 34 - Math.abs(Math.sin(i * 0.37)) * 18 - (i % 5 === 0 ? 4 : 0);
  return `${(i * 2.5).toFixed(1)},${y.toFixed(1)}`;
}).join(' ');

const SCOPE_LOW = Array.from({ length: 49 }, (_, i) => {
  const y = 43 - Math.abs(Math.cos(i * 0.5)) * 8;
  return `${(i * 2.5).toFixed(1)},${y.toFixed(1)}`;
}).join(' ');

/* ------------------------------------------------------------------ */
/*  SMALL ICONS                                                        */
/* ------------------------------------------------------------------ */

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg className="ui-icon" viewBox="0 0 12 12" aria-hidden="true">
    {children}
  </svg>
);

const IconPlay = () => (
  <Icon>
    <path d="M3 1.5v9l7.5-4.5z" />
  </Icon>
);
const IconStepBack = () => (
  <Icon>
    <path d="M2 1.5h1.5v9H2zM10.5 1.5v9L4.5 6z" />
  </Icon>
);
const IconStepFwd = () => (
  <Icon>
    <path d="M8.5 1.5H10v9H8.5zM1.5 1.5v9L7.5 6z" />
  </Icon>
);
const IconMarkIn = () => (
  <Icon>
    <path d="M8.5 1.5h-5v9h5V9H5V3h3.5z" />
  </Icon>
);
const IconMarkOut = () => (
  <Icon>
    <path d="M3.5 1.5h5v9h-5V9H7V3H3.5z" />
  </Icon>
);
const IconEye = () => (
  <svg className="ui-icon" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M1 6s2-3.5 5-3.5S11 6 11 6s-2 3.5-5 3.5S1 6 1 6z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    />
    <circle cx="6" cy="6" r="1.4" />
  </svg>
);
const IconLock = () => (
  <svg className="ui-icon" viewBox="0 0 12 12" aria-hidden="true">
    <rect x="2.5" y="5.5" width="7" height="5" rx="1" />
    <path d="M4 5.5V4a2 2 0 014 0v1.5" fill="none" stroke="currentColor" strokeWidth="1" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

const pad = (n: number) => String(n).padStart(2, '0');

/** seconds -> HH:MM:SS:FF at 24fps */
const timecode = (sec: number) => {
  const frames = Math.floor(sec * 24);
  const ff = frames % 24;
  const total = Math.floor(frames / 24);
  const ss = total % 60;
  const mm = Math.floor(total / 60) % 60;
  const hh = Math.floor(total / 3600);
  return `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
};

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const exportBtnRef = useRef<HTMLButtonElement>(null);
  const exportLabelRef = useRef<HTMLSpanElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const tcTimelineRef = useRef<HTMLSpanElement>(null);
  const tcViewportRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const curtain = curtainRef.current;
    const cursor = cursorRef.current;
    const exportBtn = exportBtnRef.current;
    if (!root || !stage || !curtain || !cursor || !exportBtn) return;

    // Reduced motion: skip the whole show and land on the finished layout.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      curtain.style.display = 'none';
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // lock scroll while the curtain is up

    // ---- measure cursor targets BEFORE any transforms are applied ----
    const stageRect = stage.getBoundingClientRect();
    const at = (el: Element | null, fx: number, fy: number) => {
      if (!el) return { left: 0, top: 0 };
      const r = el.getBoundingClientRect();
      return {
        left: r.left - stageRect.left + r.width * fx - 4,
        top: r.top - stageRect.top + r.height * fy - 2,
      };
    };
    const q = (sel: string) => root.querySelector(sel);

    const targets = {
      start: at(q('.studio-viewport'), 0.5, 0.45),
      v1a: at(q('.track-row--video .track-lane'), 0.1, 0.55),
      v1b: at(q('.track-row--video .track-lane'), 0.42, 0.55),
      fx: at(q('.track-row--fx .track-lane'), 0.5, 0.5),
      v1c: at(q('.track-row--video .track-lane'), 0.8, 0.55),
    };

    const exportTarget = () => {
      const r = exportBtn.getBoundingClientRect();
      const s = stage.getBoundingClientRect();
      return {
        left: r.left - s.left + r.width * 0.45 - 4,
        top: r.top - s.top + r.height * 0.55 - 2,
      };
    };

    const resetLive = () => {
      if (playheadRef.current) playheadRef.current.style.left = '0%';
      if (tcTimelineRef.current) tcTimelineRef.current.textContent = timecode(0);
      if (tcViewportRef.current) tcViewportRef.current.textContent = timecode(0);
      if (exportLabelRef.current) exportLabelRef.current.textContent = 'Render / Export';
    };

    const ctx = gsap.context(() => {
      /* ---------- initial hidden states ---------- */
      gsap.set(
        [
          '.studio-topbar',
          '.studio-bin',
          '.studio-inspector',
          '.studio-viewport',
          '.studio-timeline',
          '.timeline-clip',
          '.fx-clip',
          '.audio-clip',
          '.razor-cut',
          '.hero-eyebrow',
          '.hero-title',
          '.hero-subtitle',
          '.hero-accent-line',
          '.hero-description',
          '.hero-button',
          '.hero-image-frame',
          '.hero-visual-overlay',
          '.hero-scroll',
        ],
        { opacity: 0 }
      );
      gsap.set(cursor, { ...targets.start, opacity: 0 });

      // curtain
      gsap.set('.clapper', { opacity: 0, y: 26, scale: 0.92 });
      gsap.set('.clap-arm', { rotation: -27, svgOrigin: '20 52' });
      gsap.set('.roll-first', {
        opacity: 0,
        scaleX: 1.3,
        filter: 'blur(14px)',
        letterSpacing: '0.34em',
      });
      gsap.set('.roll-second', { opacity: 0, y: 20, filter: 'blur(10px)' });
      gsap.set('.roll-second-line', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.curtain-flash', { opacity: 0 });

      /* ================================================================
       *  1. INTRO CURTAIN — clapperboard, ROLLING... → CLAP → ACTION
       *     (~3.7s, deliberately slower)
       * ================================================================ */
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.to('.clapper', { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'expo.out' }, 0.1)
        // anticipation: arm lifts slowly while "ROLLING..." builds
        .to('.clap-arm', { rotation: -32, duration: 1.0, ease: 'sine.inOut' }, 0.5)
        .to(
          '.roll-first',
          {
            opacity: 1,
            scaleX: 1,
            filter: 'blur(0px)',
            letterSpacing: '0.18em',
            duration: 0.8,
            ease: 'expo.out',
          },
          0.5
        )
        .fromTo(
          '.roll-first-sweep',
          { xPercent: -130, opacity: 0 },
          { xPercent: 130, opacity: 1, duration: 0.7, ease: 'power2.inOut' },
          0.9
        )
        .to(
          '.roll-first',
          {
            opacity: 0,
            filter: 'blur(12px)',
            scaleX: 1.06,
            letterSpacing: '0.26em',
            duration: 0.28,
            ease: 'power2.in',
          },
          1.45
        )
        .set('.roll-first', { visibility: 'hidden' }, 1.75)
        // THE CLAP
        .to('.clap-arm', { rotation: 0, duration: 0.11, ease: 'power4.in' }, 1.62)
        .fromTo(
          '.curtain-flash',
          { opacity: 0 },
          { opacity: 0.55, duration: 0.05, ease: 'none' },
          1.73
        )
        .to('.curtain-flash', { opacity: 0, duration: 0.4, ease: 'power2.out' }, 1.78)
        .to('.clapper', { y: 4, duration: 0.05, yoyo: true, repeat: 3, ease: 'power1.inOut' }, 1.73)
        .to(
          '.roll-second',
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5, ease: 'expo.out' },
          1.74
        )
        .to('.roll-second-line', { scaleX: 1, duration: 0.55, ease: 'power3.out' }, 1.9)
        // exit
        .to('.roll-second-line', { scaleX: 0, transformOrigin: 'right center', duration: 0.3 }, 2.7)
        .to(
          '.roll-second',
          { opacity: 0, filter: 'blur(10px)', y: -14, duration: 0.35, ease: 'power2.in' },
          2.75
        )
        .to(
          '.clapper',
          { opacity: 0, y: -18, scale: 1.05, duration: 0.4, ease: 'power2.in' },
          2.75
        )
        .addLabel('lift', 3.05)
        .to(curtain, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, 'lift')
        .call(
          () => {
            document.body.style.overflow = prevOverflow;
          },
          [],
          'lift+=0.7'
        )
        .set(curtain, { display: 'none' }, 'lift+=0.7');

      /* ================================================================
       *  2. EDITING ASSEMBLY (~1.9s) — starts as the curtain lifts
       * ================================================================ */
      const asm = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // workspace panels snap in
      asm
        .fromTo('.studio-topbar', { y: -14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0)
        .fromTo('.studio-viewport', { scale: 0.985, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 0)
        .fromTo('.studio-bin', { x: -18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 0.05)
        .fromTo('.studio-inspector', { x: 18, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 }, 0.05)
        .fromTo('.studio-timeline', { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.1)
        .fromTo(
          '.timeline-ruler-fill',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.35, ease: 'power4.inOut' },
          0.22
        )
        .fromTo('.playhead', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.28)
        .fromTo('.track-row', { opacity: 0.3 }, { opacity: 1, stagger: 0.04, duration: 0.2 }, 0.25)
        .to(cursor, { opacity: 1, duration: 0.15 }, 0.2);

      const move = (pt: { left: number; top: number }, t: number, d = 0.2) =>
        asm.to(cursor, { left: pt.left, top: pt.top, duration: d, ease: 'power2.inOut' }, t);
      const click = (t: number) =>
        asm.to(cursor, { scale: 0.86, duration: 0.05, yoyo: true, repeat: 1 }, t);
      const drop = (sel: string, t: number, d = 0.24) =>
        asm.fromTo(
          sel,
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: d },
          t
        );
      const cut = (sel: string, t: number) =>
        asm.fromTo(sel, { scaleY: 0, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.12 }, t);

      // drop clips with the cursor, razor cuts between them
      move(targets.v1a, 0.28);
      click(0.48);
      drop('.timeline-clip-1', 0.5, 0.22);
      cut('.razor-1', 0.68);

      move(targets.v1b, 0.52, 0.18);
      click(0.7);
      drop('.timeline-clip-2', 0.72);
      cut('.razor-2', 0.88);

      move(targets.fx, 0.74, 0.16);
      asm.fromTo(
        '.fx-clip',
        { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
        { scaleX: 1, opacity: 1, stagger: 0.06, duration: 0.2 },
        0.9
      );

      move(targets.v1c, 0.92, 0.16);
      click(1.08);
      drop('.timeline-clip-3', 1.1, 0.22);
      drop('.audio-clip', 1.0, 0.3);

      // copy + portrait reveal, overlapping the assembly
      asm
        .fromTo('.hero-image-frame', { scale: 1.05, opacity: 0, filter: 'blur(8px) brightness(0.5)' },
          { scale: 1, opacity: 1, filter: 'blur(0px) brightness(1)', duration: 0.8, ease: 'expo.out' }, 0.5)
        .fromTo('.hero-visual-overlay', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.8)
        .fromTo('.hero-eyebrow', { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.35 }, 0.4)
        .fromTo('.hero-title', { y: 36, opacity: 0, scale: 1.08, filter: 'blur(8px)' },
          { y: 0, opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.65, ease: 'expo.out' }, 0.55)
        .fromTo('.hero-subtitle', { x: 18, opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { x: 0, opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.45 }, 0.8)
        .fromTo('.hero-accent-line', { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.3 }, 0.95)
        .fromTo('.hero-description', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 1.05)
        .fromTo('.hero-button', { y: 12, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.7)' }, 1.2)
        .fromTo('.hero-scroll', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.24 }, 0.9);

      // playhead sweep — drives real timecodes + preview progress
      const head = { p: 0 };
      asm
        .to(
          head,
          {
            p: END_SECONDS / TIMELINE_SECONDS,
            duration: 0.7,
            ease: 'power2.inOut',
            onUpdate: () => {
              const ph = playheadRef.current;
              if (ph) ph.style.left = `${head.p * 100}%`;
              const tc = timecode(head.p * TIMELINE_SECONDS);
              if (tcTimelineRef.current) tcTimelineRef.current.textContent = tc;
              if (tcViewportRef.current) tcViewportRef.current.textContent = tc;
            },
          },
          1.15
        )
        .fromTo(
          '.preview-progress',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
          1.15
        )
        .to(
          '.timeline-clip, .fx-clip',
          { boxShadow: '0 0 16px rgba(250, 227, 32, 0.5)', duration: 0.18, stagger: 0.04 },
          1.2
        );

      // cursor glides to the Export button and renders
      asm.to(cursor, { ...exportTarget(), duration: 0.38, ease: 'power2.inOut' }, 1.34);
      click(1.76);
      asm
        .to(
          exportBtn,
          {
            backgroundColor: '#FAE320',
            color: '#000000',
            boxShadow: '0 0 24px rgba(250, 227, 32, 0.75)',
            duration: 0.22,
          },
          1.78
        )
        .call(
          () => {
            if (exportLabelRef.current) exportLabelRef.current.textContent = 'Render complete';
          },
          [],
          1.8
        );

      // Slow the whole build so each piece is seen constructing itself.
      // 1 = original (~1.9s). 0.55 ≈ 3.5s. Lower = slower.
      const ASSEMBLY_SPEED = 0.55;
      asm.timeScale(ASSEMBLY_SPEED);

      tl.add(asm, 'lift+=0.25');

      /* ---------- re-park cursor on resize once everything has finished ---------- */
      const onResize = () => {
        if (tl.progress() === 1) gsap.set(cursor, exportTarget());
      };
      window.addEventListener('resize', onResize);

      /* ================================================================
       *  3. AMBIENT LOOPS
       * ================================================================ */
      gsap.to('.cosmos-nebula-gold', {
        scale: 1.06, opacity: 0.9, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
      gsap.to('.cosmos-nebula-purple', {
        scale: 1.08, opacity: 0.7, duration: 7.5, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });
      gsap.to('.studio-dot--yellow', {
        opacity: 0.4, duration: 0.9, repeat: -1, yoyo: true, ease: 'sine.inOut',
      });

      return () => window.removeEventListener('resize', onResize);
    }, root);

    return () => {
      ctx.revert();
      document.body.style.overflow = prevOverflow;
      resetLive();
    };
  }, []);

  return (
    <section className="hero" id="home" ref={rootRef}>
      {/* ============ INTRO CURTAIN ============ */}
      <div className="hero-curtain" ref={curtainRef} aria-hidden="true">
        <div className="curtain-flash" />
        <div className="curtain-stage">
          <div className="clapper">
            <svg viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="vk-clap-stripes"
                  width="34"
                  height="34"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(-50)"
                >
                  <rect width="17" height="34" fill="#FAE320" />
                  <rect x="17" width="17" height="34" fill="#000000" />
                </pattern>
              </defs>

              {/* board */}
              <g className="clap-body">
                <rect x="14" y="78" width="212" height="122" rx="8" fill="#000" stroke="#F4A02A" strokeWidth="3" />
                <line x1="14" y1="112" x2="226" y2="112" stroke="#F4A02A" strokeOpacity=".4" strokeWidth="1.5" />
                <line x1="14" y1="156" x2="226" y2="156" stroke="#F4A02A" strokeOpacity=".4" strokeWidth="1.5" />
                <line x1="92" y1="156" x2="92" y2="200" stroke="#F4A02A" strokeOpacity=".4" strokeWidth="1.5" />
                <line x1="160" y1="156" x2="160" y2="200" stroke="#F4A02A" strokeOpacity=".4" strokeWidth="1.5" />

                <text className="clap-label" x="26" y="94">PROD.</text>
                <text className="clap-value" x="26" y="107">VK STUDIO</text>
                <text className="clap-label" x="26" y="128">DIRECTOR</text>
                <text className="clap-value" x="26" y="146">VK</text>
                <text className="clap-label" x="128" y="128">CAMERA</text>
                <text className="clap-value" x="128" y="146">A / 24 FPS</text>
                <text className="clap-label" x="26" y="170">SCENE</text>
                <text className="clap-value" x="26" y="190">01</text>
                <text className="clap-label" x="104" y="170">TAKE</text>
                <text className="clap-value" x="104" y="190">01</text>
                <text className="clap-label" x="172" y="170">ROLL</text>
                <text className="clap-value" x="172" y="190">A01</text>
              </g>

              {/* fixed stick */}
              <rect x="14" y="54" width="212" height="22" rx="3" fill="url(#vk-clap-stripes)" stroke="#F4A02A" strokeWidth="3" />

              {/* clapping arm (rotates around the hinge at 20,52) */}
              <g className="clap-arm">
                <rect x="14" y="30" width="212" height="22" rx="3" fill="url(#vk-clap-stripes)" stroke="#F4A02A" strokeWidth="3" />
                <circle cx="20" cy="52" r="4" fill="#FAE320" stroke="#000" strokeWidth="1.5" />
              </g>
            </svg>
          </div>

          <div className="roll-stage">
            <span className="roll-word roll-first">
              ROLLING...
              <span className="roll-first-sweep" />
            </span>
            <span className="roll-word roll-second">
              ACTION
              <span className="roll-second-line" />
            </span>
          </div>
        </div>
      </div>

      {/* ============ EDITING WORKSPACE ============ */}
      <div className="hero-stage" ref={stageRef}>
        <header className="studio-topbar">
          <div className="studio-topbar-left">
            <span className="studio-dot studio-dot--gold" />
            <span className="studio-dot studio-dot--purple" />
            <span className="studio-dot studio-dot--yellow" />
            <span className="studio-file">VK_SEQUENCE_MASTER.prproj</span>
            <span className="studio-status">1080p · 24fps · Rec.709</span>
          </div>

          <nav className="studio-workspaces" aria-hidden="true">
            {WORKSPACES.map((w) => (
              <span key={w} className={`workspace-tab${w === 'Editing' ? ' is-active' : ''}`}>
                {w}
              </span>
            ))}
          </nav>

          <button type="button" className="export-btn" ref={exportBtnRef}>
            <span ref={exportLabelRef}>Render / Export</span>
          </button>
        </header>

        <div className="studio-workspace">
          {/* ---------- PROJECT BIN ---------- */}
          <aside className="studio-panel studio-bin">
            <div className="panel-header">
              <span>Project</span>
              <span className="panel-badge">5 items</span>
            </div>
            <div className="bin-search">Search bin</div>
            <div className="bin-list">
              {BIN_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className={`bin-item${item.fx ? ` bin-item--fx bin-item--${item.fx}` : ''}`}
                >
                  <span className="bin-thumb">
                    {item.thumb ? (
                      <img src={item.thumb} alt="" loading="lazy" />
                    ) : (
                      <i className="bin-fx-glyph" />
                    )}
                  </span>
                  <span className="bin-meta">
                    <span className="bin-name">{item.name}</span>
                    <span className="bin-dur">{item.dur}</span>
                  </span>
                </div>
              ))}
            </div>
          </aside>

          {/* ---------- PROGRAM MONITOR ---------- */}
          <div className="studio-viewport">
            <div className="viewport-header">
              <span className="viewport-tab">Program: VK_HERO_MASTER</span>
              <span className="viewport-opts">
                <span className="viewport-opt">Fit</span>
                <span className="viewport-opt">Full</span>
                <span className="viewport-zoom">1920×1080</span>
              </span>
            </div>

            <div className="viewport-canvas">
              <div className="cosmos-nebula cosmos-nebula-gold" aria-hidden="true" />
              <div className="cosmos-nebula cosmos-nebula-purple" aria-hidden="true" />
              <div className="viewport-guides" aria-hidden="true" />
              <div className="viewport-safe-area" aria-hidden="true" />

              <div className="hero-grid">
                <div className="hero-content">
                  <p className="hero-eyebrow">
                    VIDEO EDITOR <span>•</span> CONTENT CREATOR
                  </p>

                  <h1 className="hero-title">VK</h1>

                  <h2 className="hero-subtitle">VISUAL STORYTELLER</h2>

                  <div className="hero-accent-line" />

                  <p className="hero-description">
                    I craft stories, frame emotions, and turn ideas into visual masterpieces.
                  </p>

                  <a href="#portfolio" className="hero-button">
                    Explore My Work
                    <span aria-hidden="true">▶</span>
                  </a>
                </div>

                <div className="hero-visual">
                  <div className="hero-image-frame">
                    <img src={vkImg} alt="VK video editor portrait" className="hero-image" />
                    <div className="hero-visual-overlay" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            <div className="viewport-transport">
              <span className="transport-tc" ref={tcViewportRef}>00:00:00:00</span>
              <div className="transport-buttons" aria-hidden="true">
                <IconMarkIn />
                <IconStepBack />
                <span className="transport-play"><IconPlay /></span>
                <IconStepFwd />
                <IconMarkOut />
              </div>
              <span className="transport-dur">00:00:14:12</span>
            </div>
          </div>

          {/* ---------- EFFECT CONTROLS ---------- */}
          <aside className="studio-panel studio-inspector">
            <div className="panel-header">
              <span>Effect Controls</span>
              <span className="panel-badge">Master</span>
            </div>

            <div className="inspector-group">
              <span className="inspector-label">Transform</span>
              <div className="inspector-row"><span>Position</span><span>960.0, 540.0</span></div>
              <div className="inspector-row"><span>Scale</span><span>100.0%</span></div>
              <div className="inspector-row"><span>Rotation</span><span>0.0°</span></div>
            </div>

            <div className="inspector-group">
              <span className="inspector-label">Glow / Orion</span>

              <div className="inspector-slider">
                <div className="slider-head"><span>Gold intensity</span><span>70%</span></div>
                <div className="slider-track">
                  <i className="slider-fill slider-fill--gold" style={{ width: '70%' }} />
                  <i className="slider-knob" style={{ left: '70%' }} />
                </div>
              </div>
              <div className="inspector-slider">
                <div className="slider-head"><span>Black crush</span><span>20%</span></div>
                <div className="slider-track">
                  <i className="slider-fill slider-fill--black" style={{ width: '20%' }} />
                  <i className="slider-knob" style={{ left: '20%' }} />
                </div>
              </div>
              <div className="inspector-slider">
                <div className="slider-head"><span>Purple bloom</span><span>10%</span></div>
                <div className="slider-track">
                  <i className="slider-fill slider-fill--purple" style={{ width: '10%' }} />
                  <i className="slider-knob" style={{ left: '10%' }} />
                </div>
              </div>

              <div className="inspector-row">
                <span>Firefall</span>
                <span className="switch is-on"><i /></span>
              </div>
            </div>

            <div className="inspector-group inspector-group--scope">
              <span className="inspector-label">Luma waveform</span>
              <svg className="scope" viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true">
                <line x1="0" y1="4" x2="120" y2="4" />
                <line x1="0" y1="24" x2="120" y2="24" />
                <line x1="0" y1="44" x2="120" y2="44" />
                <polyline className="scope-low" points={SCOPE_LOW} />
                <polyline className="scope-high" points={SCOPE_HIGH} />
              </svg>
            </div>
          </aside>
        </div>

        {/* ============ TIMELINE ============ */}
        <div className="studio-timeline">
          <div className="timeline-header">
            <div className="timeline-left">
              <span className="timeline-title">VK_SEQUENCE_01</span>
              <span className="timeline-tools" aria-hidden="true">
                {TOOLS.map((t, i) => (
                  <span key={t.key} className={`timeline-tool${i === 0 ? ' is-active' : ''}`} title={t.name}>
                    {t.key}
                  </span>
                ))}
              </span>
            </div>
            <span className="timeline-timecode" ref={tcTimelineRef}>00:00:00:00</span>
            <div className="timeline-right" aria-hidden="true">
              <span className="timeline-snap">Snap</span>
              <span className="zoom-track"><i className="zoom-knob" /></span>
            </div>
          </div>

          <div className="timeline-body">
            {/* playhead rail aligns to the lane area for ruler + tracks */}
            <div className="playhead-rail" aria-hidden="true">
              <div className="playhead" ref={playheadRef}>
                <div className="playhead-cap" />
              </div>
            </div>

            <div className="timeline-ruler">
              <div className="timeline-ruler-fill" />
              <div className="ruler-scale">
                <span className="work-area" />
                {Array.from({ length: 31 }).map((_, i) => (
                  <span
                    key={i}
                    className={`tick${i % 6 === 0 ? ' tick--major' : i % 2 === 0 ? ' tick--mid' : ''}`}
                    style={{ left: `${(i / 30) * 100}%` }}
                  />
                ))}
                {[0, 3, 6, 9, 12, 15].map((s, i) => (
                  <span
                    key={s}
                    className={`tick-label${i === 5 ? ' tick-label--end' : ''}`}
                    style={{ left: `${(s / TIMELINE_SECONDS) * 100}%` }}
                  >
                    {`00:${pad(s)}`}
                  </span>
                ))}
              </div>
            </div>

            <div className="tracks-container">
              {FX_LAYERS.map((fx) => (
                <div className="track-row track-row--fx" key={fx.label}>
                  <div className="track-label"><span>{fx.track}</span></div>
                  <div className="track-lane">
                    <div
                      className={`fx-clip fx-clip--${fx.tone}`}
                      style={{ left: fx.start, width: fx.width }}
                    >
                      <span>{fx.label}</span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="track-row track-row--video">
                <div className="track-label">
                  <span>V1</span>
                  <span className="track-ctl"><IconEye /><IconLock /></span>
                </div>
                <div className="track-lane">
                  {TRACK_CLIPS.map((clip) => (
                    <div
                      key={clip.id}
                      className={`timeline-clip timeline-clip-${clip.id.split('-')[1]} timeline-clip--${clip.color}`}
                      style={{ left: clip.start, width: clip.width }}
                    >
                      <div className="clip-thumbs">
                        {clip.frames.map((frame) => (
                          <img key={frame} src={frame} alt="" loading="lazy" />
                        ))}
                      </div>
                      <span className="clip-name">{clip.label}</span>
                    </div>
                  ))}

                  <span className="razor-cut razor-1" style={{ left: '25%' }} />
                  <span className="razor-cut razor-2" style={{ left: '63%' }} />
                </div>
              </div>

              <div className="track-row track-row--audio">
                <div className="track-label">
                  <span>A1</span>
                  <span className="track-ctl track-ctl--text"><b>M</b><b>S</b></span>
                </div>
                <div className="track-lane">
                  <div className="audio-clip" style={{ left: '0%', width: '98%' }}>
                    <span className="audio-name">VK_SCORE_MASTER.wav</span>
                    <svg viewBox="0 0 110 20" preserveAspectRatio="none" aria-hidden="true">
                      {WAVE.map((h, i) => (
                        <rect key={i} x={i} y={10 - h * 9} width="0.62" height={h * 18} />
                      ))}
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="timeline-progress-bar">
            <div className="preview-progress" />
          </div>
        </div>

        {/* Bare cursor */}
        <div className="edit-cursor" ref={cursorRef} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path
              d="M4 2 L4 20 L9 15 L12 22 L15 21 L12 14 L19 14 Z"
              fill="#FAE320"
              stroke="#000000"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <span className="hero-scroll-line" />
          SCROLL
        </div>
      </div>
    </section>
  );
}