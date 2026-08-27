import {PulsingBorder} from "@paper-design/shaders-react";
import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const APPLE_TECH_COLORS = ["#EAF8FF", "#60D8FF", "#8C7CFF", "#4FE0B7"];

/**
 * Originkit Pulsating Border 的 Remotion 背景适配层。
 *
 * Paper Shaders 的 frame 参数以毫秒为单位。把 speed 固定为 0，改由
 * Remotion 帧号显式驱动 WebGL 时间，确保暂停、拖拽和导出的画面一致。
 */
export const OfficialPulsatingBorderOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const timeInMilliseconds = (frame / fps) * 1000 * 0.52;
  const reveal = interpolate(frame, [10, 42], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Interactive.Div
      name="Originkit grid background light field"
      style={{
        position: "absolute",
        inset: "1.6%",
        opacity: reveal * 0.72,
        pointerEvents: "none",
        mixBlendMode: "screen",
        filter: "drop-shadow(0 0 32px rgba(86, 204, 255, 0.22))",
      }}
    >
      <PulsingBorder
        speed={0}
        frame={timeInMilliseconds}
        width="100%"
        height="100%"
        colors={APPLE_TECH_COLORS}
        colorBack="#00000000"
        fit="contain"
        scale={1}
        roundness={0.035}
        thickness={0.038}
        softness={0.9}
        intensity={0.2}
        bloom={0.36}
        spots={4}
        spotSize={0.24}
        pulse={0.045}
        smoke={0.12}
        smokeSize={0.62}
        margin={0.012}
        minPixelRatio={1}
        maxPixelCount={1440 * 2560}
        webGlContextAttributes={{alpha: true, antialias: true, premultipliedAlpha: true}}
        style={{
          position: "absolute",
          inset: 0,
          overflow: "visible",
        }}
      />
    </Interactive.Div>
  );
};
