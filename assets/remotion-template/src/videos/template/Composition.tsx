import {AbsoluteFill, Composition} from "remotion";
import {currentProject} from "../../config";
import {OfficialPulsatingBorderOverlay} from "./OfficialPulsatingBorderOverlay";
import {VideoContent} from "./VideoContent";
import {VideoFrameTemplate} from "./VideoFrameTemplate";

const TemplateVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <VideoFrameTemplate
        backgroundEffect={<OfficialPulsatingBorderOverlay />}
        stageContent={<VideoContent />}
        caption="本期视频主题"
        headline="主标题信息区域"
        supportingText="补充说明与关键信息放在这里"
        badge="标签 / CTA"
      />
    </AbsoluteFill>
  );
};

export const TemplateComposition: React.FC = () => {
  return (
    <Composition
      id="VideoTemplatePortrait"
      component={TemplateVideo}
      durationInFrames={currentProject.durationInFrames}
      fps={30}
      width={1440}
      height={2560}
    />
  );
};
