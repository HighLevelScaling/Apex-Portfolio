import {Composition, Folder} from 'remotion';
import {catalog, formats} from './catalog';
import {LibraryReel, libraryReelDuration} from './LibraryReel';
import {Hero, HERO_DURATION, HERO_FPS} from './hero/Hero';
import {OgImage, ShowcaseTile, showcase} from './Showcase';

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Hero">
      <Composition id="Hero" component={Hero} durationInFrames={HERO_DURATION} fps={HERO_FPS} width={1920} height={1080} defaultProps={{sfxSet: 'h' as const}} />
      <Composition id="HeroVertical" component={Hero} durationInFrames={HERO_DURATION} fps={HERO_FPS} width={1080} height={1920} defaultProps={{sfxSet: 'v' as const}} />
      <Composition id="HeroSilent" component={Hero} durationInFrames={HERO_DURATION} fps={HERO_FPS} width={1920} height={1080} defaultProps={{}} />
      <Composition id="LibraryReel" component={LibraryReel} durationInFrames={libraryReelDuration} fps={30} width={1920} height={1080} />
    </Folder>
    <Folder name="Site">
      {showcase.map((t) => {
        const entry = catalog.find((c) => c.id === t.id)!;
        return (
          <Composition key={t.id} id={`Tile-${t.id}`} component={ShowcaseTile} defaultProps={{templateId: t.id, clip: t.clip, extra: t.props}} durationInFrames={entry.durationInFrames + 30} fps={30} width={960} height={540} />
        );
      })}
      <Composition id="OgImage" component={OgImage} durationInFrames={60} fps={30} width={1200} height={630} />
    </Folder>
    {formats.map((f) => (
      <Folder key={f.id} name={f.id}>
        {catalog.map((c) => (
          <Composition key={c.id} id={`${c.id}-${f.id}`} component={c.component} defaultProps={c.defaultProps} durationInFrames={c.durationInFrames} fps={30} width={f.width} height={f.height} />
        ))}
      </Folder>
    ))}
  </>
);
