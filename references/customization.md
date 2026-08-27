# Template customization

## File map

- `src/videos/template/VideoContent.tsx`: build the current episode's central animation.
- `src/videos/template/Composition.tsx`: assemble the frame, text, background effect, duration, and composition.
- `src/videos/template/VideoFrameTemplate.tsx`: shared window chrome, layout, grid, and GSAP entrance choreography.
- `src/videos/template/OfficialPulsatingBorderOverlay.tsx`: deterministic Paper shader applied only to the outer grid background.
- `src/videos/template/StoryboardStage.tsx`: data-driven sequence player for the central viewport.
- `src/videos/template/StoryboardComposition.tsx`: Storyboard manifest Composition entry.
- `src/config/design.ts`: Apple-style font stack, graphite colors, spacing, and shadows.
- `src/config/project.ts`: episode id, title, and duration.
- `public/assets/ASSET-GUIDE.md`: canonical asset classification and filename rules.
- `public/assets/shared`: reusable fonts, logos, music, sound effects, and fixed voice clips.
- `public/assets/episodes/<episode-id>`: episode-only images, footage, screen recordings, overlays, voiceover, captions, and data.
- `public/assets/episodes/<episode-id>/data/storyboard.json`: synchronized Storyboard manifest.

Create another episode's complete asset tree with:

```powershell
& "<skill-folder>\scripts\create-episode-assets.ps1" -ProjectRoot "<project-folder>" -EpisodeId "episode-002"
```

## Frame inputs

`VideoFrameTemplate` accepts:

- `stageContent`: the animation rendered inside the dark central viewport.
- `backgroundEffect`: an effect rendered after the grid but behind the window.
- `brandTitle`, `brandMeta`, `windowTitle`: chrome and brand labels.
- `caption`, `headline`, `supportingText`, `badge`: episode text areas.

Prefer editing the props in `Composition.tsx` and the contents of `VideoContent.tsx`. Change the shared frame only when the user asks for a system-wide visual change.

## Motion invariants

- Drive Remotion animation from `useCurrentFrame()`.
- GSAP timelines must be paused and seeked from `frame / fps`; do not rely on wall-clock playback.
- Keep Paper shader `speed={0}` and convert the Remotion frame to milliseconds through its `frame` prop.
- Do not use CSS keyframes or transitions for exported motion.
- The pulsating shader belongs to the outer grid background, not the content window.

## Output defaults

- Composition id: `VideoTemplatePortrait`
- Canvas: 1440 × 2560
- Frame rate: 30 FPS
- Default duration: 300 frames

Change these only when requested. After changes, run `npm run lint` and render a still for visual verification. Render a complete video only when explicitly requested.
