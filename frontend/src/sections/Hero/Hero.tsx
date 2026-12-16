import Container from '../../components/Container';
import './Hero.css';
import vkImg from "../../assets/vk.jpeg";

export default function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <Container className="hero-grid">

        <div className="hero-content">

          <p className="hero-eyebrow">
            VIDEO EDITOR <span>•</span> CONTENT CREATOR
          </p>

          <h1 className="hero-title">
            VK<span>.</span>
          </h1>

          <h2 className="hero-subtitle">
            VISUAL STORYTELLER
          </h2>

          <div className="hero-accent-line" />

          <p className="hero-description">
            I craft stories, frame emotions,
            and turn ideas into visual masterpieces.
          </p>

          <a href="#portfolio" className="hero-button">
            Explore My Work
            <span aria-hidden="true">↗</span>
          </a>

          <div className="hero-meta">
            <span>CREATIVITY</span>
            <span className="hero-meta-divider" />
            <span>STORYTELLING</span>
            <span className="hero-meta-divider" />
            <span>IMPACT</span>
          </div>

        </div>

        <div className="hero-visual">

          <div className="hero-image-wrapper">
            <img
              src={vkImg}
              alt="VK video editor portrait"
              className="hero-image"
            />

            <div className="hero-image-placeholder">
              <span>YOUR PORTRAIT GOES HERE</span>
              <small>/mock-img/hero-portrait.png</small>
            </div>
          </div>

          <div className="hero-image-glow" />

        </div>

      </Container>

      <a href="#about" className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-scroll-line" />
      </a>

    </section>
  );
}
