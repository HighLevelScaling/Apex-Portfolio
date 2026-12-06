import {Composition, Folder} from 'remotion';
import {catalog, formats} from './catalog';
import {LibraryReel, libraryReelDuration} from './LibraryReel';
import {Hero, HERO_DURATION, HERO_FPS} from './hero/Hero';
import {OgImage, ServiceRebuild, ServiceYouTube, ShowcaseTile, showcase} from './Showcase';
import {SportsCut, SPORTS_DURATION} from './SportsCut';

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
      <Composition id="Svc-Rebuild" component={ServiceRebuild} durationInFrames={105} fps={30} width={960} height={540} />
      <Composition id="Svc-YouTube" component={ServiceYouTube} durationInFrames={120} fps={30} width={960} height={540} />
      <Composition id="SportsCut-16x9" component={SportsCut} durationInFrames={SPORTS_DURATION} fps={30} width={1600} height={900} />
      <Composition id="SportsCut-4x5" component={SportsCut} durationInFrames={SPORTS_DURATION} fps={30} width={864} height={1080} />
      <Composition id="SportsCut-9x16" component={SportsCut} durationInFrames={SPORTS_DURATION} fps={30} width={720} height={1280} />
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
