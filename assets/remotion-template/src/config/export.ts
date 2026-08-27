/** 所有 Composition 默认使用的导出规格。 */
export const exportSettings = {
  /** 9:16 竖屏 2K 工作画布。 */
  width: 1440,
  height: 2560,
  fps: 30,
  codec: "h264",
  pixelFormat: "yuv420p",
  audioCodec: "aac",
  outputDirectory: "out",
} as const;
