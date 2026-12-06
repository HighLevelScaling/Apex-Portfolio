import {Config} from '@remotion/cli/config';

// Transparent by default: templates are overlays meant to sit on top of footage.
Config.setVideoImageFormat('png');
Config.setOverwriteOutput(true);
Config.setConcurrency(4);

// Optional: point Remotion at an existing Chrome (e.g. in CI or a container).
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
