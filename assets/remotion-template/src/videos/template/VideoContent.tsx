import {Easing, Interactive, interpolate, useCurrentFrame} from "remotion";

/**
 * 每期视频主要修改这里。组件会被放入视频框中央的保留舞台。
 */
export const VideoContent: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [36, 64], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Interactive.Div
      name="Episode main animation"
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "rgba(225,239,247,0.58)",
        fontSize: 34,
        fontWeight: 700,
        letterSpacing: "0.12em",
        opacity,
      }}
    >
      在 VideoContent.tsx 中制作本期动画
    </Interactive.Div>
  );
};
