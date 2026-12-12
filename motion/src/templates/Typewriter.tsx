import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {theme, BrandProps} from '../theme';
import {useOutro, useUnit} from '../lib/anim';

export type TypewriterProps = BrandProps & {text: string; charsPerFrame?: number; mono?: boolean};

export const Typewriter: React.FC<TypewriterProps> = ({text, charsPerFrame = 0.8, accent = theme.accent, ink = theme.ink, mono = false}) => {
  const frame = useCurrentFrame();
  const u = useUnit();
  const out = useOutro(8);
  const shown = text.slice(0, Math.floor(frame * charsPerFrame));
  const cursorOn = Math.floor(frame / 8) % 2 === 0 || shown.length < text.length;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 100 * u, opacity: out}}>
      <div style={{fontFamily: mono ? 'ui-monospace, Menlo, monospace' : theme.sans, fontWeight: 600, fontSize: 72 * u, color: ink, lineHeight: 1.25, maxWidth: 1500 * u, textAlign: 'left'}}>
        {shown}
        <span style={{display: 'inline-block', width: 6 * u, height: 72 * u, marginLeft: 6 * u, background: accent, verticalAlign: 'text-bottom', opacity: cursorOn ? 1 : 0}} />
      </div>
    </AbsoluteFill>
  );
};
