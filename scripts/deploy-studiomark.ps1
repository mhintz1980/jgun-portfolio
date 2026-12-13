# JG-019 — build & deploy studiomark.dev via Cloudflare Pages direct upload.
#
# Launch topology (2026-11-03): /home/, /torque-wrench/ and /quiet-machine/ are public;
# / is a redirect-only shell to /home/. M249 stays in git but never ships: the build drops
# public/models/m249-transformed.glb (build/excludePublicAssets.ts) and the launch gate below
# fails closed if any M249 file or reference reaches dist/. Full runbook, one-time setup, and DNS
# records: project/context/deployment.md.
#
# One-time:  npx wrangler login   (browser flow, Mark's Cloudflare account)
# Custom domain (one-time, Porkbun): see project/context/deployment.md §DNS.
#
# Flags:
#   -SkipSync    skip npm run sync-assets (the launch GLBs are tracked in git)
#   -DryRun      build and verify only; do not upload
param(
  [switch]$SkipSync,
  [switch]$DryRun
)
$ErrorActionPreference = 'Stop'

# Native commands do not throw on a non-zero exit under 'Stop', so check every one.
function Invoke-Step([string]$Label, [scriptblock]$Command) {
  Write-Host "==> $Label"
  & $Command
  if ($LASTEXITCODE -ne 0) { throw "$Label failed (exit $LASTEXITCODE)" }
}

$root = Split-Path -Parent $PSScriptRoot
Push-Location $root
try {
  if (-not $SkipSync) { Invoke-Step 'sync-assets' { npm run sync-assets } }

  $dist = Join-Path $root 'dist'
  if (Test-Path $dist) { Remove-Item -Recurse -Force $dist }

  Invoke-Step 'typecheck' { npm run typecheck }
  # Evidence 73: serialize workers to avoid the CAD import timeout without relaxing assertions.
  Invoke-Step 'tests' { npm test -- --maxWorkers=1 }
  Invoke-Step 'build' { npm run build }

  # The public homepage is proto/merged overlaid on the build (same contract as
  # scripts/deploy-home-proto.sh). `npm run build` alone emits the older Vite homepage, and
  # deploying without this overlay replaced the live reticle homepage on 2026-12-12
  # (deployment 062d15aa, corrected by 4da833b1). Keep the overlay here.
  $proto = Join-Path $root 'proto\merged'
  $homeDist = Join-Path $dist 'home'
  if (-not (Test-Path (Join-Path $proto 'main.js'))) { throw 'proto/merged homepage source is missing' }
  Copy-Item -Path (Join-Path $proto '*') -Destination $homeDist -Recurse -Force
  $homeIndex = Get-Content (Join-Path $proto 'index.html') -Raw -Encoding UTF8
  $homeIndex = $homeIndex.Replace(
    '<meta name="robots" content="noindex">',
    '<meta name="robots" content="index, follow">' + "`n" + '<link rel="canonical" href="https://studiomark.dev/home/">'
  )
  $homeIndex = [regex]::Replace(
    $homeIndex,
    '<meta name="description" content="[^"]*">',
    '<meta name="description" content="Mark Hintz, mechanical designer and systems builder: precision tooling, industrial pump packages, and the tools around the CAD.">'
  )
  [IO.File]::WriteAllText((Join-Path $homeDist 'index.html'), $homeIndex, (New-Object System.Text.UTF8Encoding($false)))
  # Fail closed if the overlay did not land: the homepage must carry the reticle theme token.
  if (-not (Select-String -Path (Join-Path $homeDist 'index.html') -Pattern '--reticle-ink' -Quiet)) {
    throw 'dist/home/index.html is missing the reticle homepage overlay — refusing to deploy.'
  }

  # Belt and braces on top of the node gate: these two must hold even if the gate script changes.
  foreach ($page in @('index.html', 'home\index.html', 'torque-wrench\index.html', 'quiet-machine\index.html')) {
    if (-not (Test-Path (Join-Path $dist $page))) { throw "build did not produce dist/$page" }
  }
  if (Test-Path (Join-Path $dist 'models\m249-transformed.glb')) {
    throw 'dist/models/m249-transformed.glb exists — M249 must not ship. Refusing to deploy.'
  }

  Invoke-Step 'launch gate' { node scripts/verify-launch-dist.mjs }

  if ($DryRun) {
    Write-Host 'Dry run: dist/ verified, nothing uploaded.'
    return
  }

  Invoke-Step 'wrangler deploy' { npx --yes wrangler pages deploy dist --project-name=jgun-portfolio --branch=main }
  Write-Host 'Deployed. Verify: https://jgun-portfolio.pages.dev/home/ + https://studiomark.dev (after DNS)'
}
finally {
  Pop-Location
}
