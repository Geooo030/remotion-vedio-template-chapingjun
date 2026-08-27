# Codex Storyboard integration

Use this mode when the user wants Codex Storyboard to control the content inside the template's central viewport.

## Responsibility boundary

- Codex Storyboard owns shot order, duration, A/B Roll, dialogue, visual prompt, generator, and generated media.
- `process-storyboard-tasks` generates one pending row at a time and returns the verified asset to Storyboard.
- The Remotion template owns the persistent outer frame, moving grid, background shader, and final sequential playback.
- `public/assets/episodes/<episode-id>/data/storyboard.json` is the deterministic handoff between the two systems.

Do not modify Storyboard's data directory directly. Use its MCP project and generation-task tools.

## Sync workflow

1. Use `list_storyboard_projects`, then `get_storyboard_project` for the selected project.
2. Confirm the project aspect ratio. The full template is 9:16, while its central stage is close to square. Prefer a 1:1 Storyboard project when shots are designed solely for the central stage. Existing 9:16 media is shown with `contain` by default to avoid destructive cropping.
3. Use `process-storyboard-tasks` for pending `image-gen`, `hyperframes`, or `remotion` rows. Preserve every task's exact `outputDir`, size, duration, and project id.
4. After tasks are ready, fetch the complete project again. Copy or download each ready media asset into:
   - images: `public/assets/episodes/<episode-id>/images/storyboard/<shot-id>.<ext>`
   - videos: `public/assets/episodes/<episode-id>/videos/storyboard/<shot-id>.<ext>`
5. Normalize the project into `data/storyboard.json`. Preserve the returned shot order and durations. Set each local `mediaPath` relative to `public/`; leave it `null` for manual or unfinished rows.
6. Run `npm run lint`, render representative stills from early/middle/late shots, and open `StoryboardTemplatePortrait` in Studio.

Never make the Remotion render depend on `localhost:43218`. Local media and the manifest must be sufficient after Storyboard is closed.

## Manifest contract

```json
{
  "version": 1,
  "source": {
    "projectId": "project-id",
    "title": "Project title",
    "aspectRatio": "1:1",
    "syncedAt": "YYYY-MM-DD"
  },
  "shots": [
    {
      "id": "shot-id",
      "rollType": "A-ROLL",
      "mediaType": "video",
      "duration": 5,
      "dialogue": "Spoken line",
      "visualPrompt": "Visual direction",
      "generator": "remotion",
      "notes": "Editing notes",
      "mediaPath": "assets/episodes/episode-001/videos/storyboard/shot-id.mp4",
      "fit": "contain"
    }
  ]
}
```

`fit` is optional and defaults to `contain`. Do not infer critical rendering values from free-text notes.

## Remotion behavior

`StoryboardStage` uses cumulative time boundaries to prevent rounding drift. It plays one `Series.Sequence` per shot. If `mediaPath` is absent, the central stage shows the shot number, visual prompt, and dialogue as a production placeholder. The frame and background remain mounted once for the whole video.

The Storyboard generation workflow does not assemble the final episode by itself; this Composition performs that assembly.
