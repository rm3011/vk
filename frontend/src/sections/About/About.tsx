import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import Container from '../../components/Container';
import OrbitImages from '../../components/OrbitImages/OrbitImages';
import './About.css';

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

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.about-eyebrow',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.55 },
        0
      )
        .fromTo(
          '.about-title',
          { y: 50, opacity: 0, filter: 'blur(10px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8 },
          0.15
        )
        .fromTo(
          '.about-copy',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.4
        )
        .fromTo(
          '.about-cta',
          { y: 18, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'back.out(1.6)' },
          0.6
        )
        .fromTo(
          '.about-highlight',
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.1, duration: 0.5 },
          0.7
        )
        .fromTo(
          '.about-orbit-wrap',
          { scale: 0.86, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.95, ease: 'power3.out' },
          0.3
        )
        .fromTo(
          '.about-orbit-center',
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.6)' },
          0.8
        );

      // Ambient breath on center badge
      gsap.to('.about-orbit-center', {
        y: -8,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.6,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={rootRef}>
      <div className="about-stage">
        <Container className="about-grid">
          <div className="about-left">
            <p className="about-eyebrow">ABOUT ME</p>

            <h2 className="about-title">
              I EDIT. I CREATE.
              <br />
              <span>I INSPIRE.</span>
            </h2>

            <p className="about-copy">
              I'm <strong>VK</strong> — a passionate video editor and content
              creator, dedicated to crafting high-quality content that informs,
              entertains, and leaves an impact.
            </p>

            <a href="#contact" className="about-cta">
              Know More About Me <span aria-hidden="true">↗</span>
            </a>

            <ul className="about-highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="about-highlight">
                  <span className="about-check">✓</span>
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
                radiusX={520}
                radiusY={210}
                rotation={-8}
                duration={26}
                itemSize={130}
                itemRadius={20}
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
                    <span className="about-orbit-kicker">SHOWREEL</span>
                    <span className="about-orbit-title">VK</span>
                    <span className="about-orbit-sub">CREATIVE CUTS</span>
                  </div>
                }
              />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}