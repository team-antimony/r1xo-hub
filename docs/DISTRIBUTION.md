# Release and server distribution

This repository publishes the public r1xo site (`r1xo.imaginary.network`) and Cloudflare Pages download
endpoints. Source code lives in `team-antimony/r1xo-launcher`, `team-antimony/r1xo-client`, and
`team-antimony/r1xo-server`; game-derived data never belongs in this repository.

## Artifact classes

| Artifact | Where | Contains |
|---|---|---|
| `r1xo-launcher-<version>-<target>.zip` | `team-antimony/r1xo-launcher` GitHub Releases, [r1xo.imaginary.network/download](https://r1xo.imaginary.network/download) & R2 `launcher/<version>/` | standalone native `r1xo` launcher (`windows-x86_64`, `windows-x86`, `linux-x86_64`, `linux-aarch64`), `README.md`, `LICENSE`, `NOTICE.md`, `CHANGELOG.md` |
| `r1xo-client-<version>.zip` | `team-antimony/r1xo-client` GitHub Releases & R2 `client/<version>/` | client mod DLLs (`client/r1xo.dll`, `client/r1-iips.dll`, `client/r1-version.dll`), `client/ui_319/*.gfx.bps`, `client/r1xo-english.txt`, `backend/local_auth/`, embedded `python/`, `mods/r1dbg/`, `README.md`, `LICENSE`, `NOTICE.md`, `CHANGELOG.md` (**no `r1xo.exe` launcher binary**) |
| `r1xo-server-<version>.zip` | `team-antimony/r1xo-server` GitHub Releases & R2 `server/<version>/` | `server/bin/codoMP_319.exe`, launch scripts (`host.cmd`, `host.sh`, `server/start-server.ps1`, `server/start-server.sh`), configs, `server/scripts/`, `server/data/base/main/r1xo_svr_scripts.iwd`, `README.md`, `LICENSE`, `NOTICE.md`, `CHANGELOG.md` |

Every release carries `SHA256SUMS.txt` and an explicit pre-release software disclaimer in `README.md` and `NOTICE.md`.
Source availability: `r1xo-launcher` is `GPL-3.0-only`, `r1xo-client` is `GPL-3.0`, and `r1xo-server` is
`AGPL-3.0-or-later`.

## Cloudflare R2 Manifest (`channels/{release,beta}.json`, `schema: 2`)

The launcher checks `https://releases.imaginary.network/channels/{release,beta}.json` on startup (overridable via
`--manifest-url` / `R1XO_MANIFEST_URL`) to track **Launcher**, **Client**, and **Server** versions independently:

```json
{
  "schema": 2,
  "channel": "release",
  "base_url": "https://releases.imaginary.network",
  "compat": 1,
  "default_master": "master.imaginary.network:20810",
  "launcher": {
    "version": "0.5.0",
    "targets": {
      "windows-x86_64": { "name": "r1xo-launcher-0.5.0-windows-x86_64.zip", "path": "launcher/0.5.0/r1xo-launcher-0.5.0-windows-x86_64.zip", "size": 0, "sha256": "..." },
      "windows-x86": { "name": "r1xo-launcher-0.5.0-windows-x86.zip", "path": "launcher/0.5.0/r1xo-launcher-0.5.0-windows-x86.zip", "size": 0, "sha256": "..." }
    }
  },
  "client": {
    "version": "0.5.0",
    "asset": { "name": "r1xo-client-0.5.0.zip", "path": "client/0.5.0/r1xo-client-0.5.0.zip", "size": 0, "sha256": "..." }
  },
  "server": {
    "version": "0.5.0",
    "asset": { "name": "r1xo-server-0.5.0.zip", "path": "server/0.5.0/r1xo-server-0.5.0.zip", "size": 0, "sha256": "..." }
  }
}
```

## Server files

`r1xo-server-<version>.zip` is built and published on `team-antimony/r1xo-server` GitHub Releases (with optional R2
mirroring) and staged automatically by the launcher. It excludes retail game executables, `.ff` fastfiles, `.ifs`
archives, keys, caches, profiles, and logs. At runtime, a host points `host.cmd -GameDir` / `start-server.ps1 -GameDir`
at their own local `3.19.26.22` installation, from which zones and streamed models are mounted in memory. Every release
artifact is verified by SHA-256 before staging.
