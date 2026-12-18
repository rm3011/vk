import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Container from '../../components/Container';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  'Creative & Modern Edits',
  'Fast Turnaround',
  'Attention to Detail',
  'Client-Focused Approach',
];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: '+=1600',
          scrub: 1,
          pin: '.about-stage',
          pinSpacing: true,
          anticipatePin: 1,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        '.about-eyebrow',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.5 },
        0
      )
        .fromTo(
          '.about-title',
          { y: 60, opacity: 0, filter: 'blur(10px)' },
          { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9 },
          0.2
        )
        .fromTo(
          '.about-copy',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.6
        )
        .fromTo(
          '.about-cta',
          { y: 20, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.6)' },
          0.9
        )
        .fromTo(
          '.about-highlight',
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.15, duration: 0.55 },
          1.0
        )
        .fromTo(
          '.about-crystal',
          { scale: 0.6, rotate: -12, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, duration: 1.1, ease: 'back.out(1.3)' },
          0.9
        )
        .fromTo(
          '.about-filmstrip',
          { y: 80, opacity: 0, rotate: -3 },
          { y: 0, opacity: 1, rotate: 0, duration: 1.0 },
          1.1
        );

      gsap.to('.about-crystal', {
        y: '+=10',
        rotate: 3,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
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
          </div>

          <div className="about-right">
            <ul className="about-highlights">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="about-highlight">
                  <span className="about-check">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="about-crystal" aria-hidden="true">
              <span className="about-crystal-core" />
            </div>
          </div>
        </Container>

        <div className="about-filmstrip" aria-hidden="true">
          {[
            'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=60',
            'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=60',
            'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=60',
            'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&q=60',
            'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&q=60',
          ].map((src, i) => (
            <div className="film-frame" key={src}>
              <img src={src} alt="" loading="lazy" />
              <span>0{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}