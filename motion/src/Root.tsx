import {Composition, Folder} from 'remotion';
import {catalog, formats} from './catalog';
import {LibraryReel, libraryReelDuration} from './LibraryReel';
import {Hero, HERO_DURATION, HERO_FPS} from './hero/Hero';

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="Hero">
      <Composition id="Hero" component={Hero} durationInFrames={HERO_DURATION} fps={HERO_FPS} width={1920} height={1080} />
      <Composition id="LibraryReel" component={LibraryReel} durationInFrames={libraryReelDuration} fps={30} width={1920} height={1080} />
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
