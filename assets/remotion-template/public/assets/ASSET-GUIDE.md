# 视频素材目录

本目录是 Remotion 项目所有媒体素材的唯一存放位置。组件通过 `src/config/asset-paths.ts` 与 Remotion `staticFile()` 引用文件。

```text
public/assets/
├─ shared/                         # 所有期数可复用
│  ├─ fonts/                       # 已获授权的 woff2/woff/ttf
│  ├─ logos/                       # SVG/PNG/WebP 品牌与栏目 Logo
│  └─ audio/
│     ├─ music/                    # 通用 BGM、片头片尾音乐
│     ├─ sfx/                      # 通用点击、转场、提示音
│     └─ voice/                    # 通用口播与固定播报
└─ episodes/
   └─ episode-001/                 # 本期独占素材
      ├─ images/
      │  ├─ backgrounds/           # 背景图与纹理
      │  ├─ illustrations/         # 插画、图标与透明元素
      │  ├─ screenshots/           # 网页、应用与产品截图
      │  └─ storyboard/            # 分镜台同步的成品图片
      ├─ videos/
      │  ├─ footage/               # 实拍或下载的视频片段
      │  ├─ screen-recordings/     # 屏幕录制
      │  ├─ overlays/              # 透明通道、粒子与叠加视频
      │  └─ storyboard/            # 分镜台同步的成品视频
      ├─ audio/
      │  ├─ voiceover/             # 本期旁白
      │  ├─ music/                 # 本期音乐
      │  └─ sfx/                   # 本期音效
      ├─ captions/                 # SRT、VTT、JSON 字幕
      └─ data/                     # 文案、图表数据与时间点 JSON
```

## 规则

1. 跨期复用素材放入 `shared`；只服务本期的素材放入对应 `episodes/<episode-id>`。
2. 文件名使用小写英文、数字和连字符，例如 `opening-logo-white.svg`，不要使用空格。
3. 不在 `src`、项目根目录或 `out` 中散放媒体文件。
4. 新一期复制 `episode-001` 的空目录结构，并同步修改 `src/config/project.ts`。
5. Apple SF Pro 等受许可约束的字体不随模板分发；只放入有权使用的字体文件。
