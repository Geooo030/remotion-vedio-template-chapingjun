[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$Destination,

  [switch]$SkipInstall
)

$ErrorActionPreference = "Stop"

$skillDirectory = Split-Path -Parent $PSScriptRoot
$templateDirectory = Join-Path $skillDirectory "assets\remotion-template"
$destinationPath = [System.IO.Path]::GetFullPath($Destination)
$destinationRoot = [System.IO.Path]::GetPathRoot($destinationPath)

if (-not (Test-Path -LiteralPath $templateDirectory)) {
  throw "Bundled Remotion template was not found: $templateDirectory"
}

if ($destinationPath.TrimEnd('\') -eq $destinationRoot.TrimEnd('\')) {
  throw "Refusing to create a project at a drive root. Choose a dedicated project folder."
}

if (Test-Path -LiteralPath $destinationPath) {
  $existingItems = @(Get-ChildItem -LiteralPath $destinationPath -Force)
  if ($existingItems.Count -gt 0) {
    throw "Destination is not empty: $destinationPath"
  }
} else {
  New-Item -ItemType Directory -Path $destinationPath | Out-Null
}

Get-ChildItem -LiteralPath $templateDirectory -Force | ForEach-Object {
  Copy-Item -LiteralPath $_.FullName -Destination $destinationPath -Recurse -Force
}

if (-not $SkipInstall) {
  & npm install --prefix $destinationPath
  if ($LASTEXITCODE -ne 0) {
    throw "npm install failed in $destinationPath"
  }
}

Write-Output "Created Remotion video template at: $destinationPath"
Write-Output "Composition: VideoTemplatePortrait"
Write-Output "Edit: src\videos\template\VideoContent.tsx"
Write-Output "Preview: npm run dev"
