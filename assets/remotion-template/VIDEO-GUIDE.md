# Remotion 视频制作约定

Codex 在编写或修改视频前，应先阅读 `src/config` 中的规则。本文件只说明目录职责，具体可执行参数以配置文件为准。

## 目录职责

```text
src/
├─ config/                       # 所有视频共用的制作规则
│  ├─ design.ts                  # 字体、颜色、色值、视觉风格
│  ├─ export.ts                  # 分辨率、帧率、编码与输出目录
│  ├─ project.ts                 # 当前期数、标题、时长
│  └─ asset-paths.ts             # 素材路径的唯一入口
└─ videos/
   └─ template/                  # 可复用竖屏视频框
      ├─ Composition.tsx         # Composition 与框架组装
      ├─ VideoFrameTemplate.tsx  # 视频框、栅格和 GSAP 动效
      ├─ VideoContent.tsx        # 每期主要内容入口
      ├─ StoryboardStage.tsx     # 分镜清单驱动的中央镜头播放器
      ├─ StoryboardComposition.tsx # Storyboard 专用 Composition
      └─ OfficialPulsatingBorderOverlay.tsx # 背景光栅效果

public/assets/
├─ ASSET-GUIDE.md                # 完整素材分类与命名规则
├─ shared/                       # 跨期复用素材
│  ├─ fonts/
│  ├─ logos/
│  └─ audio/{music,sfx,voice}/
└─ episodes/
   └─ episode-001/               # 仅本期使用的素材
      ├─ images/{backgrounds,illustrations,screenshots}/
      ├─ videos/{footage,screen-recordings,overlays}/
      ├─ audio/{voiceover,music,sfx}/
      ├─ captions/
      └─ data/

out/                             # 渲染结果，不作为素材引用
```

## 使用规则

1. 全局规则只在 `src/config` 修改，组件不要重复写颜色、字体和导出尺寸。
2. Logo、固定字体和通用音频放入 `public/assets/shared`，具体分类先读 `public/assets/ASSET-GUIDE.md`。
3. 每期独有素材必须放入自己的 `public/assets/episodes/<期数>` 目录。
4. 新一期优先修改 `VideoContent.tsx`；需要并行保留多期时再复制 `src/videos/template`，并更新 `src/config/project.ts`。
5. 代码通过 `src/config/asset-paths.ts` 配合 Remotion `staticFile()` 引用素材。
6. 视频成片统一输出到 `out/`。
7. 分镜模式只同步已验证的本地媒体和 `data/storyboard.json`，Remotion 不直接依赖 Storyboard 服务。

## 当前视觉规范

- 字体：Apple 系统字体栈，macOS 优先 `SF Pro Display / PingFang SC`，Windows 回退到 `Microsoft YaHei UI / Segoe UI`。
- 配色：黑灰石墨科技风，使用枪灰网格、冷白高光与克制的冰蓝能量线。
- 画幅：9:16，1440×2560，30 FPS。
- 背景：细密移动栅格、黑灰石墨渐变和画面外围的低强度流动光场。
- 布局：中间窗口的深色舞台通过 `stageContent` 注入本期动画；背景光效不得放入视频框内。
- 动画：GSAP 时间线保持暂停并由 Remotion 帧号 seek；Paper shader 使用 `speed={0}` 与毫秒 `frame`，保证预览和导出一致。
- Apple 的 SF Pro 字体文件受官方许可限制，不复制或嵌入本项目。
