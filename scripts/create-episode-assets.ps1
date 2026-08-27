[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$ProjectRoot,

  [Parameter(Mandatory = $true)]
  [ValidatePattern('^[a-z0-9][a-z0-9-]*$')]
  [string]$EpisodeId
)

$ErrorActionPreference = "Stop"

$resolvedProject = [System.IO.Path]::GetFullPath($ProjectRoot)
if (-not (Test-Path -LiteralPath $resolvedProject -PathType Container)) {
  throw "Project root does not exist: $resolvedProject"
}

$assetRoot = Join-Path $resolvedProject "public\assets\episodes"
$episodeRoot = Join-Path $assetRoot $EpisodeId
$folders = @(
  "images\backgrounds",
  "images\illustrations",
  "images\screenshots",
  "images\storyboard",
  "videos\footage",
  "videos\screen-recordings",
  "videos\overlays",
  "videos\storyboard",
  "audio\voiceover",
  "audio\music",
  "audio\sfx",
  "captions",
  "data"
)

foreach ($relativeFolder in $folders) {
  $folder = Join-Path $episodeRoot $relativeFolder
  New-Item -ItemType Directory -Path $folder -Force | Out-Null
  $placeholder = Join-Path $folder ".gitkeep"
  if (-not (Test-Path -LiteralPath $placeholder)) {
    New-Item -ItemType File -Path $placeholder | Out-Null
  }
}

Write-Output "Episode asset workspace ready: $episodeRoot"
