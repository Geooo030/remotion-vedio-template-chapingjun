import {Video} from "@remotion/media";
import {
  AbsoluteFill,
  CanvasImage,
  Easing,
  Interactive,
  Series,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type StoryboardShot = {
  id: string;
  rollType: "A-ROLL" | "B-ROLL";
  mediaType: "image" | "video";
  duration: number;
  dialogue: string;
  visualPrompt: string;
  generator: "manual" | "image-gen" | "hyperframes" | "remotion";
  notes: string;
  mediaPath: string | null;
  fit?: "cover" | "contain";
};

export type StoryboardManifest = {
  version: number;
  source: {
    projectId: string;
    title: string;
    aspectRatio: string;
    syncedAt: string;
  };
  shots: StoryboardShot[];
};

export const getStoryboardDurationInFrames = (
  manifest: StoryboardManifest,
  fps: number,
) => Math.max(1, Math.round(manifest.shots.reduce((total, shot) => total + shot.duration, 0) * fps));

const getShotDurationsInFrames = (manifest: StoryboardManifest, fps: number) => {
  let elapsedSeconds = 0;

  return manifest.shots.map((shot) => {
    const startFrame = Math.round(elapsedSeconds * fps);
    elapsedSeconds += shot.duration;
    const endFrame = Math.round(elapsedSeconds * fps);
    return Math.max(1, endFrame - startFrame);
  });
};

const getMediaSource = (mediaPath: string) =>
  /^https?:\/\//u.test(mediaPath) ? mediaPath : staticFile(mediaPath);

const StoryboardShotView: React.FC<{
  shot: StoryboardShot;
  shotIndex: number;
  totalShots: number;
  durationInFrames: number;
}> = ({shot, shotIndex, totalShots, durationInFrames}) => {
  const frame = useCurrentFrame();
  const fadeFrames = Math.min(10, Math.max(1, Math.floor(durationInFrames / 4)));
  const mediaSource = shot.mediaPath ? getMediaSource(shot.mediaPath) : null;
  const mediaFit = shot.fit ?? "contain";

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        opacity: interpolate(
          frame,
          [0, fadeFrames, durationInFrames - fadeFrames, durationInFrames - 1],
          [0, 1, 1, 0],
          {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        ),
        scale: interpolate(frame, [0, durationInFrames], [1.025, 1], {
          easing: Easing.out(Easing.quad),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {mediaSource && shot.mediaType === "image" ? (
        <CanvasImage
          name={`Storyboard image ${shotIndex + 1}`}
          src={mediaSource}
          width={1280}
          height={1460}
          fit={mediaFit}
          style={{position: "absolute", inset: 0, width: "100%", height: "100%"}}
        />
      ) : null}

      {mediaSource && shot.mediaType === "video" ? (
        <Video
          name={`Storyboard video ${shotIndex + 1}`}
          src={mediaSource}
          objectFit={mediaFit}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        />
      ) : null}

      {!mediaSource ? (
        <Interactive.Div
          name={`Storyboard placeholder ${shotIndex + 1}`}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "58px 64px 64px",
            background:
              "radial-gradient(circle at 22% 18%, rgba(77,178,226,0.16), transparent 34%), radial-gradient(circle at 82% 76%, rgba(132,103,232,0.13), transparent 38%), linear-gradient(145deg, #11161A 0%, #080A0C 100%)",
          }}
        >
          <Interactive.Div
            name="Storyboard shot metadata"
            style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}
          >
            <span
              style={{
                padding: "9px 17px",
                border: "2px solid rgba(91,221,177,0.62)",
                borderRadius: 7,
                color: "#61E2B5",
                fontFamily: "'SFMono-Regular', Consolas, monospace",
                fontSize: 22,
                letterSpacing: "0.08em",
              }}
            >
              {shot.rollType}
            </span>
            <span
              style={{
                color: "rgba(183,205,218,0.56)",
                fontFamily: "'SFMono-Regular', Consolas, monospace",
                fontSize: 21,
                letterSpacing: "0.08em",
              }}
            >
              SHOT {String(shotIndex + 1).padStart(2, "0")} / {String(totalShots).padStart(2, "0")}
            </span>
          </Interactive.Div>

          <Interactive.Div
            name="Storyboard visual prompt"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "rgba(105,217,255,0.16)",
                fontFamily: "'SFMono-Regular', Consolas, monospace",
                fontSize: 158,
                fontWeight: 900,
                lineHeight: 0.8,
              }}
            >
              {String(shotIndex + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                maxWidth: "88%",
                color: "rgba(224,236,243,0.76)",
                fontSize: 31,
                fontWeight: 600,
                lineHeight: 1.55,
              }}
            >
              {shot.visualPrompt}
            </div>
          </Interactive.Div>

          <Interactive.Div
            name="Storyboard dialogue"
            style={{
              padding: "28px 32px",
              border: "1px solid rgba(132,175,198,0.2)",
              borderRadius: 16,
              background: "rgba(3,6,8,0.58)",
              color: "rgba(242,247,250,0.9)",
              fontSize: 30,
              fontWeight: 650,
              lineHeight: 1.48,
              boxShadow: "0 18px 48px rgba(0,0,0,0.22)",
            }}
          >
            {shot.dialogue}
          </Interactive.Div>
        </Interactive.Div>
      ) : null}

      <Interactive.Div
        name="Storyboard timing rail"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 5,
          background: "rgba(117,151,170,0.14)",
        }}
      >
        <div
          style={{
            width: `${interpolate(frame, [0, durationInFrames - 1], [0, 100], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}%`,
            height: "100%",
            background: "linear-gradient(90deg, #49E1B0, #61D8FF, #957DFF)",
            boxShadow: "0 0 18px rgba(92,210,255,0.52)",
          }}
        />
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const StoryboardStage: React.FC<{manifest: StoryboardManifest}> = ({manifest}) => {
  const {fps} = useVideoConfig();
  const shotDurations = getShotDurationsInFrames(manifest, fps);

  return (
    <AbsoluteFill>
      <Series>
        {manifest.shots.map((shot, shotIndex) => (
          <Series.Sequence
            key={shot.id}
            durationInFrames={shotDurations[shotIndex]}
          >
            <StoryboardShotView
              shot={shot}
              shotIndex={shotIndex}
              totalShots={manifest.shots.length}
              durationInFrames={shotDurations[shotIndex]}
            />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
