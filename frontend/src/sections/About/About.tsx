import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OrbitImages from '../../components/OrbitImages/OrbitImages';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  'Creative & Modern Edits',
  'Fast Turnaround',
  'Attention to Detail',
  'Client-Focused Approach',
];

const ORBIT_IMAGES = [
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=75',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=75',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=75',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&q=75',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=75',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=75',
];

const orbitSizeFor = (w: number) => {
  if (w <= 650) return { radiusX: 200, radiusY: 86, itemSize: 68, rotation: -6 };
  if (w <= 950) return { radiusX: 310, radiusY: 130, itemSize: 88, rotation: -8 };
  if (w <= 1280) return { radiusX: 420, radiusY: 170, itemSize: 104, rotation: -8 };
  return { radiusX: 480, radiusY: 190, itemSize: 114, rotation: -8 };
};

function useOrbitSize() {
  const [size, setSize] = useState(() =>
    orbitSizeFor(typeof window === 'undefined' ? 1280 : window.innerWidth)
  );

  useEffect(() => {
    let timer: number;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const next = orbitSizeFor(window.innerWidth);
        setSize((prev) => (prev.radiusX === next.radiusX ? prev : next));
      }, 150);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      window.clearTimeout(timer);
    };
  }, []);

  return size;
}

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const orbit = useOrbitSize();

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: rootRef.current, start: 'top 72%', once: true },
      });

      tl.fromTo(
        '.about-ruler-line',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.85, ease: 'power4.inOut' },
        0
      )
        .fromTo('.about-ruler-tc', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }, 0.25)
        .fromTo(
          '.about-eyebrow',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.5 },
          0.2
        )
        .fromTo(
          '.about-title',
          { y: 44, opacity: 0, filter: 'blur(8px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.75 },
          0.35
        )
        .fromTo('.about-copy', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.55)
        .fromTo(
          '.about-cta',
          { y: 16, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)' },
          0.75
        )
        .fromTo(
          '.about-highlight',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.45 },
          0.85
        )
        .fromTo(
          '.about-orbit-wrap',
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.9 },
          0.45
        )
        .fromTo(
          '.about-orbit-center',
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.75, ease: 'back.out(1.6)' },
          0.95
        )
        .call(() => {
          gsap.to('.about-orbit-center', {
            y: -7,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={rootRef}>
      <div className="about-stage">
        <div className="about-container">
          <div className="about-ruler" aria-hidden="true">
            <span className="about-ruler-tc">00:00:15:00</span>
            <span className="about-ruler-line" />
          </div>

          <div className="about-grid">
            <div className="about-left">
              <p className="about-eyebrow">ABOUT ME</p>

              <h2 className="about-title">
                I EDIT. I CREATE.
                <br />
                <span>I INSPIRE.</span>
              </h2>

              <p className="about-copy">
                I'm <strong>VK</strong> — a passionate video editor and content creator,
                dedicated to crafting high-quality content that informs, entertains, and
                leaves an impact.
              </p>

              <a href="#contact" className="about-cta">
                Know More About Me <span aria-hidden="true">↗</span>
              </a>

              <ul className="about-highlights">
                {HIGHLIGHTS.map((item) => (
                  <li key={item} className="about-highlight">
                    <span className="about-check" aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-right">
              <div className="about-orbit-wrap">
                <OrbitImages
                  images={ORBIT_IMAGES}
                  shape="ellipse"
                  radiusX={orbit.radiusX}
                  radiusY={orbit.radiusY}
                  rotation={orbit.rotation}
                  duration={26}
                  itemSize={orbit.itemSize}
                  itemRadius={18}
                  depth={0.72}
                  shadow={0.6}
                  hoverScale={1.14}
                  hoverSpeed={0.25}
                  showPath
                  pathColor="rgba(244, 160, 42, 0.5)"
                  pathWidth={2}
                  pathDash={6}
                  easing="linear"
                  intro
                  centerContent={
                    <div className="about-orbit-center">
                      <span className="about-orbit-kicker">
                        <i className="about-rec" aria-hidden="true" />
                        SHOWREEL
                      </span>
                      <span className="about-orbit-title">VK</span>
                      <span className="about-orbit-sub">CREATIVE CUTS</span>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}