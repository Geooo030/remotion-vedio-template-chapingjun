# Remotion Video Template · 差评君竖屏框架

一个可复用的 Codex SKILL，内置 1440×2560、30 FPS 的 Remotion 竖屏模板：Apple Graphite 风格窗口、移动栅格、GSAP 动效、Paper Shader 背景光场，以及可选的 Codex Storyboard 中央内容驱动。

![模板预览](assets/template-preview.png)

## 包含内容

- `SKILL.md`：Codex 技能入口与制作约定。
- `assets/remotion-template`：可独立运行的完整 Remotion 工程。
- `VideoTemplatePortrait`：手工制作中央内容的 Composition。
- `StoryboardTemplatePortrait`：由 Storyboard 清单驱动中央内容的 Composition。
- `scripts/create-remotion-template.ps1`：复制模板并安装依赖。
- `scripts/create-episode-assets.ps1`：为新一期创建标准素材目录。

## 安装为 Codex SKILL

将仓库克隆或复制到：

```text
%USERPROFILE%\.codex\skills\remotion-vedio-template
```

技能名保留为 `$remotion-vedio-template`，与现有项目调用方式兼容。

## 创建新视频项目

```powershell
& ".\scripts\create-remotion-template.ps1" -Destination "G:\work\my-new-video"
```

进入生成的工程后：

```powershell
npm run dev
```

然后打开：

- `http://localhost:3000/VideoTemplatePortrait`
- `http://localhost:3000/StoryboardTemplatePortrait`

## Storyboard 工作流

Storyboard 负责镜头顺序、时长、台词、视觉提示和镜头媒体；Remotion 保持外围模板稳定，只在中央 `stageContent` 中按顺序播放。同步后的媒体与清单保存在：

```text
public/assets/episodes/<episode-id>/
├─ images/storyboard/
├─ videos/storyboard/
└─ data/storyboard.json
```

详细规则见 [Storyboard integration](references/storyboard-integration.md)。

## 注意

- 动画由 Remotion 帧号确定性驱动，不依赖 CSS keyframes 或浏览器实时时钟。
- Apple SF Pro 等受许可限制的字体文件不会随仓库分发。
- API Key、生成服务凭据和本地 Storyboard 数据不应提交到仓库。
