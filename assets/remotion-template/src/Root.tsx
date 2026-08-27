import "./index.css";
import {StoryboardTemplateComposition} from "./videos/template/StoryboardComposition";
import {TemplateComposition} from "./videos/template/Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <TemplateComposition />
      <StoryboardTemplateComposition />
    </>
  );
};
