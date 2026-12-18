import LogoLoop from '../../components/LogoLoop';
import type { LogoItem } from '../../components/LogoLoop';
import './LogoLoopSection.css';

const TOOL_LOGOS: LogoItem[] = [
  {
    node: (
      <>
        <span className="tool-badge">Pr</span>
        <span className="tool-name">Premiere Pro</span>
      </>
    ),
    title: 'Adobe Premiere Pro',
    hoverColor: '#9999FF',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--purple">Ae</span>
        <span className="tool-name">After Effects</span>
      </>
    ),
    title: 'Adobe After Effects',
    hoverColor: '#D4A0FF',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--gold">DR</span>
        <span className="tool-name">DaVinci Resolve</span>
      </>
    ),
    title: 'DaVinci Resolve',
    hoverColor: '#F4A02A',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--purple">C4D</span>
        <span className="tool-name">Cinema 4D</span>
      </>
    ),
    title: 'Maxon Cinema 4D',
    hoverColor: '#61dafb',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--gold">Bl</span>
        <span className="tool-name">Blender</span>
      </>
    ),
    title: 'Blender',
    hoverColor: '#F4A02A',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--purple">FC</span>
        <span className="tool-name">Final Cut Pro</span>
      </>
    ),
    title: 'Final Cut Pro',
    hoverColor: '#F487E2',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--gold">Au</span>
        <span className="tool-name">Audition</span>
      </>
    ),
    title: 'Adobe Audition',
    hoverColor: '#00E4BB',
  },
  {
    node: (
      <>
        <span className="tool-badge tool-badge--purple">CC</span>
        <span className="tool-name">CapCut</span>
      </>
    ),
    title: 'CapCut',
    hoverColor: '#FAE320',
  },
];

export default function LogoLoopSection() {
  return (
    <section className="tools-section" id="tools">
      <div className="tools-glow tools-glow-gold" aria-hidden="true" />
      <div className="tools-glow tools-glow-purple" aria-hidden="true" />

      <div className="tools-header">
        <p className="tools-eyebrow">TOOLKIT</p>
        <h2 className="tools-title">
          EDITING <span>ARSENAL</span>
        </h2>
        <p className="tools-sub">
          Software and motion tools I use to cut, grade, animate, and deliver
          every frame.
        </p>
      </div>

      <div className="tools-marquee">
        <LogoLoop
          logos={TOOL_LOGOS}
          speed={85}
          direction="left"
          logoHeight={44}
          gap={22}
          hoverSpeed={0.15}
          fadeOut
          fadeOutWidth={0.12}
          scaleOnHover
          scrollBoost={0.4}
          draggable
          labels="inline"
          ariaLabel="Editing software and motion graphics tools"
          className="logoloop--tools"
        />
      </div>
    </section>
  );
}