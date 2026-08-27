import {AbsoluteFill, Composition} from "remotion";
import storyboardJson from "../../../public/assets/episodes/episode-001/data/storyboard.json";
import {OfficialPulsatingBorderOverlay} from "./OfficialPulsatingBorderOverlay";
import {
  getStoryboardDurationInFrames,
  StoryboardStage,
  type StoryboardManifest,
} from "./StoryboardStage";
import {VideoFrameTemplate} from "./VideoFrameTemplate";

const FPS = 30;
const manifest = storyboardJson as StoryboardManifest;
const durationInFrames = getStoryboardDurationInFrames(manifest, FPS);

const StoryboardTemplateVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoFrameTemplate
        backgroundEffect={<OfficialPulsatingBorderOverlay />}
        stageContent={<StoryboardStage manifest={manifest} />}
        brandTitle="CODEX STORYBOARD"
        brandMeta={`${manifest.shots.length} SHOTS / ${manifest.source.aspectRatio}`}
        windowTitle="STORYBOARD.OS"
        caption={manifest.source.title}
        headline="分镜台驱动的内容层"
        supportingText="镜头顺序、时长与媒体来自 Storyboard 清单"
        badge="SYNCED"
      />
    </AbsoluteFill>
  );
};

export const StoryboardTemplateComposition: React.FC = () => {
  return (
    <Composition
      id="StoryboardTemplatePortrait"
      component={StoryboardTemplateVideo}
      durationInFrames={durationInFrames}
      fps={FPS}
      width={1440}
      height={2560}
    />
  );
};
