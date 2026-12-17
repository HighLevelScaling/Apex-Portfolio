import {AbsoluteFill, Series} from 'remotion';
import {catalog} from './catalog';
import {theme} from './theme';
import {useUnit} from './lib/anim';

const Label: React.FC<{n: number; id: string; category: string}> = ({n, id, category}) => {
  const u = useUnit();
  return (
    <div style={{position: 'absolute', left: 50 * u, top: 40 * u, fontFamily: theme.sans, fontSize: 30 * u, color: theme.muted, letterSpacing: 2 * u}}>
      <span style={{color: theme.accent, fontWeight: 800}}>{String(n).padStart(2, '0')}</span> {id} · {category}
    </div>
  );
};

/** Review reel: every template in sequence with its name. */
export const LibraryReel: React.FC = () => (
  <AbsoluteFill style={{background: '#0d0d0d'}}>
    <Series>
      {catalog.map((c, i) => {
        const C = c.component;
        const pad = c.category === 'Transition' ? 16 : 0;
        return (
          <Series.Sequence key={c.id} durationInFrames={c.durationInFrames + pad}>
            <AbsoluteFill style={{background: c.category === 'Transition' ? 'linear-gradient(135deg,#1b1b1b,#333)' : '#0d0d0d'}}>
              <Series>
                {pad > 0 && (
                  <Series.Sequence durationInFrames={pad / 2} layout="none">{null}</Series.Sequence>
                )}
                <Series.Sequence durationInFrames={c.durationInFrames}>
                  <C {...c.defaultProps} />
                </Series.Sequence>
              </Series>
              <Label n={i + 1} id={c.id} category={c.category} />
            </AbsoluteFill>
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);

export const libraryReelDuration = catalog.reduce((s, c) => s + c.durationInFrames + (c.category === 'Transition' ? 16 : 0), 0);
