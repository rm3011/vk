import LogoLoop from '../../components/LogoLoop';
import type { LogoItem } from '../../components/LogoLoop';
import './LogoLoopSection.css';

const SIZE = 88;

const TOOL_LOGOS: LogoItem[] = [
  {
    src: 'https://cdn.simpleicons.org/adobepremierepro/FCDFC6',
    alt: 'Pr',
    title: 'Premiere Pro',
    hoverColor: '#9999FF',
  },
  {
    src: 'https://cdn.simpleicons.org/davinciresolve/FCDFC6',
    alt: 'DaVinci Resolve',
    title: 'DaVinci Resolve',
    hoverColor: '#F4A02A',
  },
  {
    src: 'https://cdn.simpleicons.org/adobeaftereffects/FCDFC6',
    alt: 'Ae',
    title: 'After Effects',
    hoverColor: '#D4A0FF',
  },
  {
    src: 'https://cdn.simpleicons.org/figma/FCDFC6',
    alt: 'Figma',
    title: 'Figma',
    hoverColor: '#F24E1E',
  },
];

export default function LogoLoopSection() {
  return (
    <section className="tools-section" id="tools">
      <div className="tools-glow tools-glow-gold" aria-hidden="true" />
      <div className="tools-glow tools-glow-purple" aria-hidden="true" />

      <div className="tools-marquee">
        <LogoLoop
          logos={TOOL_LOGOS}
          speed={62}
          direction="left"
          logoHeight={SIZE}
          gap={128}
          hoverSpeed={0.1}
          fadeOut
          fadeOutWidth={0.1}
          scaleOnHover
          scrollBoost={0.32}
          draggable
          muted={0.3}
          labels="none"
          ariaLabel="Editing software and motion graphics tools"
          className="logoloop--tools"
        />
      </div>
    </section>
  );
}