# Genix — brand identity exploration

This folder contains the isolated brand exploration handoff. The full editable package is delivered as eight base64 text parts because the GitHub file API accepts text content only.

## Restore the complete package

From this directory, concatenate the four parts and decode:

```sh
cat source-archive.part-*.b64 | base64 -d > genix-brand-exploration-source.tar.gz
tar -xzf genix-brand-exploration-source.tar.gz
```

On Windows PowerShell:

```powershell
$parts = Get-Content source-archive.part-*.b64 -Raw
[IO.File]::WriteAllBytes("genix-brand-exploration-source.tar.gz", [Convert]::FromBase64String(($parts -replace '\s','')))
tar -xzf genix-brand-exploration-source.tar.gz
```

Open `genix-brand-exploration/comparison/index.html` after extraction.

The archive contains option-01 through option-08, editable standalone SVG symbols, monochrome and inverted versions, GENIX and full-name lockups, favicon files, 16/24/32px previews, per-option READMEs, comparison visuals and the scored recommendation.

No live site file has been modified: `src/layouts/Layout.astro`, `src/styles/global.css` and `public/favicon.svg` are unchanged. This branch is an exploration only; nothing is merged into `main`.

Recommended shortlist: **08 — Switchback**, **07 — Signal / Period**, **02 — The Trace**.
