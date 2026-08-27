---
name: remotion-vedio-template
description: Create or extend portrait Remotion videos using a reusable Apple-graphite window frame, moving grid, GSAP choreography, deterministic shader background, and optional Codex Storyboard-driven central content. Use when starting a new video from this framework or connecting its video frame to Storyboard; do not use for unrelated Remotion styles.
---

# Remotion Vedio Template

Use the bundled project in `assets/remotion-template` as the canonical starting point. It contains a complete 1440×2560 Remotion project, not just isolated components.

## Start a new project

For a new or empty destination, run:

```powershell
& "<skill-folder>\scripts\create-remotion-template.ps1" -Destination "<new-project-folder>"
```

The script refuses non-empty destinations and drive roots. It copies the bundled project and installs dependencies. Use `-SkipInstall` only when dependency installation should be deferred.

For an existing project, inspect it first and merge only the needed files and dependencies. Never overwrite unrelated user work. Required runtime dependencies are Remotion, React, GSAP, `@gsap/react`, Tailwind v4 integration, and `@paper-design/shaders-react` with `@paper-design/shaders`.

## Build the episode

1. Read the generated `VIDEO-GUIDE.md`, `public/assets/ASSET-GUIDE.md`, and `src/config` before editing.
2. Put the episode animation in `src/videos/template/VideoContent.tsx` and inject it through `stageContent`.
3. Set titles and labels in `src/videos/template/Composition.tsx`.
4. Put reusable assets under `public/assets/shared` and episode-only assets under `public/assets/episodes/<episode-id>`. For a new episode, run `scripts/create-episode-assets.ps1` from this skill, then update `src/config/project.ts`.
5. Preserve the black-gray Apple-style frame unless the user requests a system-level redesign.
6. Keep the pulsating light field in the outer moving-grid background. It must not outline or sit inside the content window.

Animation must be deterministic: seek paused GSAP timelines from `useCurrentFrame()`, and drive the Paper shader with `speed={0}` plus a frame-derived millisecond value. Do not use CSS keyframes, transitions, or wall-clock animation for exported motion.

Run `npm run lint` after edits. Start Studio with `npm run dev` and open `/VideoTemplatePortrait` for preview. Render a still when visual verification is useful; render a complete video only when the user explicitly asks.

Read [references/customization.md](references/customization.md) when changing layout regions, animation timing, Composition dimensions, or the shared frame system.

## Storyboard mode

When Codex Storyboard should control the central viewport, use the bundled `StoryboardTemplatePortrait` Composition and read [references/storyboard-integration.md](references/storyboard-integration.md) completely before syncing or processing tasks. Keep synchronization explicit and one-way: Storyboard to verified local media and manifest to Remotion. Do not read or edit the Storyboard data directory directly, and do not make rendering depend on its local server.
