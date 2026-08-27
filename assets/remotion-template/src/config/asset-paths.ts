import {currentProject} from "./project";

const sharedRoot = "assets/shared";
const episodeRoot = `assets/episodes/${currentProject.id}`;

/**
 * staticFile() 接收的路径。这里只维护路径，不在组件中散写素材位置。
 */
export const assets = {
  shared: {
    root: sharedRoot,
    fonts: `${sharedRoot}/fonts`,
    logos: `${sharedRoot}/logos`,
    audio: {
      root: `${sharedRoot}/audio`,
      music: `${sharedRoot}/audio/music`,
      sfx: `${sharedRoot}/audio/sfx`,
      voice: `${sharedRoot}/audio/voice`,
    },
  },
  episode: {
    root: episodeRoot,
    images: {
      root: `${episodeRoot}/images`,
      backgrounds: `${episodeRoot}/images/backgrounds`,
      illustrations: `${episodeRoot}/images/illustrations`,
      screenshots: `${episodeRoot}/images/screenshots`,
      storyboard: `${episodeRoot}/images/storyboard`,
    },
    videos: {
      root: `${episodeRoot}/videos`,
      footage: `${episodeRoot}/videos/footage`,
      screenRecordings: `${episodeRoot}/videos/screen-recordings`,
      overlays: `${episodeRoot}/videos/overlays`,
      storyboard: `${episodeRoot}/videos/storyboard`,
    },
    audio: {
      root: `${episodeRoot}/audio`,
      voiceover: `${episodeRoot}/audio/voiceover`,
      music: `${episodeRoot}/audio/music`,
      sfx: `${episodeRoot}/audio/sfx`,
    },
    captions: `${episodeRoot}/captions`,
    data: `${episodeRoot}/data`,
  },
} as const;
