/**
 * 全部视频共用的视觉规范。Codex 制作画面前应先读取此文件。
 * 修改这里即可统一调整字体、颜色和基础风格。
 */
export const design = {
  fonts: {
    /** macOS 优先使用 Apple 系统字体；Windows 使用中文系统字体稳定渲染。 */
    primary: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'PingFang SC'",
    fallback: "'Microsoft YaHei UI', 'Segoe UI', Arial, sans-serif",
    weights: {
      regular: 400,
      medium: 500,
      bold: 700,
    },
  },
  colors: {
    background: "#090A0C",
    surface: "#14171A",
    primary: "#272C31",
    accent: "#8C99A3",
    text: "#F3F6F8",
    mutedText: "#97A2AB",
    grid: "rgba(150, 174, 191, 0.34)",
    glow: "rgba(225, 241, 252, 0.88)",
  },
  style: {
    name: "Apple Graphite Future",
    cornerRadius: 24,
    spacingUnit: 8,
    shadow: "0 32px 100px rgba(0, 0, 0, 0.48)",
  },
} as const;
