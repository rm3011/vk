import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';
import vkImg from '../../assets/vk.jpeg';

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
    color: 'purple',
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
    color: 'yellow',
    frames: [
      'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=160&q=60',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=160&q=60',
    ],
  },
];

const FX_LAYERS = [
  { label: 'GOLD_NEBULA_GLOW', track: 'FX 1', start: '6%', width: '40%', tone: 'gold' },
  { label: 'PURPLE_COSMOS_BLOOM', track: 'FX 2', start: '22%', width: '46%', tone: 'purple' },
  { label: 'VK_TITLE_MATTE', track: 'FX 3', start: '44%', width: '48%', tone: 'gold' },
];

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const exportBtnRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(
        [
          '.timeline-clip',
          '.fx-clip',
          '.razor-cut',
          '.hero-title',
          '.hero-subtitle',
          '.hero-description',
          '.hero-button',
          '.hero-eyebrow',
          '.hero-accent-line',
          '.hero-scroll',
        ],
        { opacity: 0 }
      );

      gsap.set('.hero-image-frame', { opacity: 1 });

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // ---------- 1. INTRO CURTAIN (ROLLING... / ACTION) ----------
      tl.set('.roll-first', {
        opacity: 0,
        scaleX: 1.35,
        filter: 'blur(14px)',
        letterSpacing: '0.32em',
      })
        .set('.roll-second', {
          opacity: 0,
          y: 18,
          filter: 'blur(10px)',
        })
        .to('.roll-first', {
          opacity: 1,
          scaleX: 1,
          filter: 'blur(0px)',
          letterSpacing: '0.18em',
          duration: 0.6,
          ease: 'expo.out',
        })
        .fromTo(
          '.roll-first-sweep',
          { xPercent: -130, opacity: 0 },
          { xPercent: 130, opacity: 1, duration: 0.55, ease: 'power2.inOut' },
          '-=0.35'
        )
        .to(
          '.roll-first',
          {
            opacity: 0,
            filter: 'blur(12px)',
            scaleX: 1.06,
            letterSpacing: '0.26em',
            duration: 0.38,
            ease: 'power2.in',
          },
          '+=0.18'
        )
        .set('.roll-first', { visibility: 'hidden' })
        .to(
          '.roll-second',
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.42,
            ease: 'expo.out',
          },
          '-=0.12'
        )
        .fromTo(
          '.roll-second-line',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.42, ease: 'power3.out' },
          '-=0.22'
        )
        .to(
          '.roll-second',
          {
            opacity: 0,
            filter: 'blur(10px)',
            y: -14,
            duration: 0.34,
            ease: 'power2.in',
          },
          '+=0.24'
        )
        .to(
          '.roll-second-line',
          { scaleX: 0, transformOrigin: 'right center', duration: 0.28 },
          '-=0.28'
        )
        .to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '-=0.05'
        );

      // ---------- 2. 2.5s POST-CURTAIN EDITING ASSEMBLY ----------
      tl.fromTo(
        cursorRef.current,
        { left: '16vw', top: '56vh', opacity: 0, scale: 1.08 },
        { left: '16vw', top: '56vh', opacity: 1, scale: 1, duration: 0.28 },
        '-=0.28'
      )
        .fromTo(
          '.timeline-ruler-fill',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.38, ease: 'power4.inOut' },
          '-=0.16'
        )
        .fromTo(
          '.playhead',
          { scaleY: 0, transformOrigin: 'top center' },
          { scaleY: 1, duration: 0.22 },
          '-=0.26'
        )
        .fromTo(
          '.track-row',
          { opacity: 0.25 },
          { opacity: 0.7, stagger: 0.05, duration: 0.18 },
          '-=0.18'
        )
        // Clip 1 drop
        .to(
          cursorRef.current,
          { left: '26vw', top: '66vh', duration: 0.34, ease: 'power2.inOut' },
          '-=0.08'
        )
        .to(
          cursorRef.current,
          { scale: 0.86, duration: 0.05, yoyo: true, repeat: 1 },
          '-=0.05'
        )
        .fromTo(
          '.timeline-clip-1',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power3.out' },
          '-=0.06'
        )
        .fromTo(
          '.razor-1',
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.14 },
          '-=0.08'
        )
        // Clip 2 drop
        .to(
          cursorRef.current,
          { left: '48vw', top: '66vh', duration: 0.34, ease: 'power2.inOut' },
          '-=0.03'
        )
        .fromTo(
          '.timeline-clip-2',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.32, ease: 'power3.out' },
          '-=0.05'
        )
        .fromTo(
          '.razor-2',
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.14 },
          '-=0.08'
        )
        // FX layers stack
        .to(
          cursorRef.current,
          { left: '64vw', top: '53vh', duration: 0.3, ease: 'power2.inOut' },
          '-=0.03'
        )
        .fromTo(
          '.fx-clip',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            opacity: 1,
            stagger: 0.07,
            duration: 0.26,
            ease: 'power3.out',
          },
          '-=0.05'
        )
        // Clip 3 drop
        .to(
          cursorRef.current,
          { left: '74vw', top: '66vh', duration: 0.3, ease: 'power2.inOut' },
          '-=0.03'
        )
        .fromTo(
          '.timeline-clip-3',
          { scaleX: 0, opacity: 0, transformOrigin: 'left center' },
          { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power3.out' },
          '-=0.05'
        )
        .fromTo(
          '.razor-3',
          { scaleY: 0, opacity: 0 },
          { scaleY: 1, opacity: 1, duration: 0.14 },
          '-=0.08'
        )
        // Playhead sweep across the timeline
        .to(
          cursorRef.current,
          { left: '10vw', top: '40vh', duration: 0.34, ease: 'power2.inOut' },
          '-=0.03'
        )
        .to(
          '.playhead',
          { left: '98%', duration: 0.78, ease: 'power2.inOut' },
          '-=0.08'
        )
        .fromTo(
          '.preview-progress',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.78, ease: 'power2.inOut' },
          '-=0.78'
        )
        .to(
          '.timeline-clip, .fx-clip',
          {
            boxShadow: '0 0 18px rgba(250, 227, 32, 0.55)',
            duration: 0.18,
            stagger: 0.05,
          },
          '-=0.65'
        );

      // ---------- 3. PORTRAIT LOCK + COPY + RENDER CLICK ----------
      tl.fromTo(
        '.hero-eyebrow',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.24 },
        '-=0.7'
      )
        .fromTo(
          '.hero-title',
          { y: 40, opacity: 0, scale: 1.1, filter: 'blur(8px)' },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.4,
            ease: 'expo.out',
          },
          '-=0.6'
        )
        .fromTo(
          '.hero-subtitle',
          { x: 18, opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { x: 0, opacity: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.3 },
          '-=0.48'
        )
        .fromTo(
          '.hero-accent-line',
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.22 },
          '-=0.38'
        )
        .fromTo(
          '.hero-description',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.26 },
          '-=0.32'
        )
        .fromTo(
          '.hero-button',
          { y: 12, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(1.7)' },
          '-=0.24'
        )
        .fromTo(
          '.hero-image-frame',
          { scale: 1.06, opacity: 0.4, filter: 'blur(8px) brightness(0.5)' },
          {
            scale: 1,
            opacity: 1,
            filter: 'blur(0px) brightness(1)',
            duration: 0.5,
            ease: 'expo.out',
          },
          '-=0.85'
        )
        .fromTo(
          '.hero-visual-overlay',
          { opacity: 0 },
          { opacity: 1, duration: 0.38 },
          '-=0.38'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.24 },
          '-=0.16'
        );

      // Measure the RENDER / EXPORT button and park the cursor right on it
      const settleCursorOnExport = () => {
        const btn = exportBtnRef.current;
        const cursor = cursorRef.current;
        if (!btn || !cursor) return;

        const btnRect = btn.getBoundingClientRect();
        const cursorRect = cursor.getBoundingClientRect();
        // Center the cursor tip inside the button
        const targetX = btnRect.left + btnRect.width * 0.42 - cursorRect.width * 0.2;
        const targetY = btnRect.top + btnRect.height * 0.55 - cursorRect.height * 0.2;

        gsap.to(cursor, {
          left: targetX,
          top: targetY,
          duration: 0.42,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.to(cursor, {
              scale: 0.86,
              duration: 0.07,
              yoyo: true,
              repeat: 1,
              ease: 'power2.inOut',
            });
          },
        });
      };

      // Trigger cursor move + click at the end of the 2.5s sequence
      tl.call(settleCursorOnExport)
        .to(
          exportBtnRef.current,
          {
            backgroundColor: '#FAE320',
            color: '#100510',
            boxShadow: '0 0 24px rgba(250, 227, 32, 0.75)',
            duration: 0.25,
          },
          '-=0.2'
        );

      // Re-settle on window resize
      const onResize = () => settleCursorOnExport();
      window.addEventListener('resize', onResize);

      // ---------- 4. AMBIENT LOOPS ----------
      gsap.to('.cosmos-nebula-gold', {
        scale: 1.06,
        opacity: 0.9,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.cosmos-nebula-purple', {
        scale: 1.08,
        opacity: 0.85,
        duration: 7.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      return () => window.removeEventListener('resize', onResize);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="home" ref={rootRef}>
      {/* Intro Curtain */}
      <div className="hero-curtain" ref={curtainRef} aria-hidden="true">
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

      {/* Editing Workspace */}
      <div className="hero-stage">
        <header className="studio-topbar">
          <div className="studio-topbar-left">
            <span className="studio-dot studio-dot--gold" />
            <span className="studio-dot studio-dot--purple" />
            <span className="studio-dot studio-dot--yellow" />
            <span className="studio-file">VK_SEQUENCE_MASTER.prproj</span>
            <span className="studio-status">1080p • 24fps • REC.709</span>
          </div>

          <div className="studio-tools">
            <span className="studio-tool is-active">SELECT (V)</span>
            <span className="studio-tool">RAZOR (C)</span>
            <span className="studio-tool">SLIP (Y)</span>
            <span className="studio-tool">PEN (P)</span>
            <span className="studio-tool">TYPE (T)</span>
          </div>

          <button
            type="button"
            className="export-btn"
            ref={exportBtnRef}
          >
            RENDER / EXPORT
          </button>
        </header>

        <div className="studio-workspace">
          <aside className="studio-panel studio-bin">
            <div className="panel-header">
              <span>PROJECT BIN</span>
              <span className="panel-badge">LOADED</span>
            </div>
            <div className="bin-list">
              <div className="bin-item">
                <span className="bin-icon">🎞</span>
                <span>ROLLING_SCENE_01.mp4</span>
              </div>
              <div className="bin-item">
                <span className="bin-icon">🎞</span>
                <span>HERO_PORTRAIT_CUT.mov</span>
              </div>
              <div className="bin-item">
                <span className="bin-icon">🎞</span>
                <span>ACTION_SEQUENCE_FINAL.mp4</span>
              </div>
              <div className="bin-item bin-item--fx">
                <span className="bin-icon">✦</span>
                <span>GOLD_NEBULA_GLOW.aep</span>
              </div>
              <div className="bin-item bin-item--fx">
                <span className="bin-icon">✦</span>
                <span>PURPLE_COSMOS_BLOOM.aep</span>
              </div>
            </div>
          </aside>

          <div className="studio-viewport">
            <div className="viewport-header">
              <span>COMPOSITION — VK_HERO_MASTER</span>
              <span className="viewport-zoom">1920×1080 • FIT</span>
            </div>

            <div className="viewport-canvas">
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
                    I craft stories, frame emotions, and turn ideas into visual
                    masterpieces.
                  </p>

                  <a href="#portfolio" className="hero-button">
                    Explore My Work
                    <span aria-hidden="true">▶</span>
                  </a>
                </div>

                <div className="hero-visual">
                  <div className="hero-image-frame">
                    <img
                      src={vkImg}
                      alt="VK video editor portrait"
                      className="hero-image"
                    />
                    <div className="hero-visual-overlay" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            <div className="viewport-transport">
              <span>00:00:00:00</span>
              <div className="transport-buttons">
                <span>⏮</span>
                <span>▶</span>
                <span>⏭</span>
              </div>
              <span>00:00:14:12</span>
            </div>
          </div>

          <aside className="studio-panel studio-inspector">
            <div className="panel-header">
              <span>EFFECT CONTROLS</span>
              <span className="panel-badge">MASTER</span>
            </div>
            <div className="inspector-group">
              <span className="inspector-label">TRANSFORM</span>
              <div className="inspector-row">
                <span>Position</span>
                <span>960.0, 540.0</span>
              </div>
              <div className="inspector-row">
                <span>Scale</span>
                <span>100.0%</span>
              </div>
              <div className="inspector-row">
                <span>Rotation</span>
                <span>0.0°</span>
              </div>
            </div>
            <div className="inspector-group">
              <span className="inspector-label">GLOW / ORION</span>
              <div className="inspector-row">
                <span>Gold Intensity</span>
                <span>70%</span>
              </div>
              <div className="inspector-row">
                <span>Purple Bloom</span>
                <span>30%</span>
              </div>
              <div className="inspector-row">
                <span>Firefall</span>
                <span>ON</span>
              </div>
            </div>
          </aside>
        </div>

        <div className="studio-timeline">
          <div className="timeline-header">
            <span className="timeline-title">TIMELINE — VK_SEQUENCE_01</span>
            <span className="timeline-timecode">PLAYHEAD 00:00:00:00</span>
          </div>

          <div className="timeline-ruler">
            <div className="timeline-ruler-fill" />
            <div className="ruler-ticks">
              <span>00:00</span>
              <span>00:03</span>
              <span>00:06</span>
              <span>00:09</span>
              <span>00:12</span>
              <span>00:15</span>
            </div>
          </div>

          <div className="tracks-container">
            <div className="playhead">
              <div className="playhead-cap" />
            </div>

            {FX_LAYERS.map((fx) => (
              <div className="track-row track-row--fx" key={fx.label}>
                <div className="track-label">
                  <span>{fx.track}</span>
                </div>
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

                <span className="razor-cut razor-1" style={{ left: '24.5%' }} />
                <span className="razor-cut razor-2" style={{ left: '62%' }} />
                <span className="razor-cut razor-3" style={{ left: '63.5%' }} />
              </div>
            </div>

            <div className="track-row track-row--audio">
              <div className="track-label">
                <span>A1</span>
              </div>
              <div className="track-lane track-lane--empty">
                <span className="empty-hint">DROP AUDIO / SCORE</span>
              </div>
            </div>
          </div>

          <div className="timeline-progress-bar">
            <div className="preview-progress" />
          </div>
        </div>

        {/* Bare cursor — no "editor" tag */}
        <div className="edit-cursor" ref={cursorRef} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none">
            <path
              d="M4 2 L4 20 L9 15 L12 22 L15 21 L12 14 L19 14 Z"
              fill="#FAE320"
              stroke="#100510"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <a href="#about" className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <span className="hero-scroll-line" />
        </a>
      </div>
    </section>
  );
}