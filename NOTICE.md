# Notice — r1xo Hub & Website

## Pre-release software disclaimer

`r1xo` (`r1xo-launcher`, `r1xo-client`, and `r1xo-server`) is unfinished pre-release software under active development.
All software linked or indexed by this site is provided "as is", without warranty of any kind. Gameplay parity, network
protocol compatibility (`r1_compat`), and configuration formats may be incomplete, unstable, or change without notice
between releases.

## Non-affiliation and scope

`r1xo` is an independent community preservation and interoperability project for *Call of Duty: Online* (`3.19.26.22`,
build `1649370`). It is not affiliated with, authorized, sponsored, or endorsed by Activision Publishing, Inc., Tencent
Holdings Ltd., Raven Software, or any of their affiliates. All *Call of Duty* trademarks and game copyrights belong to
their respective owners.

This repository (`r1xo-hub`) contains only the source code for the public `r1xo.imaginary.network` website, user and
server-host documentation, and Cloudflare Workers/Pages distribution endpoints. Neither this repository nor any official
`r1xo` release archive distributes retail game executables, fastfiles (`.ff`), IIPS archives (`.ifs`), cryptographic
keys, or extracted retail game assets. Running `r1xo` requires your own local installation of *Call of Duty: Online*
`3.19.26.22`.

## License and related repositories

This repository (`team-antimony/r1xo-hub`) is licensed under the GNU General Public License v3.0 (`GPL-3.0`; see
[LICENSE](LICENSE)). Each distributed `r1xo` software package carries its own `LICENSE` and `NOTICE.md`:

| Project | Repository | License |
|---|---|---|
| **r1xo Launcher** | https://github.com/team-antimony/r1xo-launcher | `GPL-3.0-only` |
| **r1xo Client** | https://github.com/team-antimony/r1xo-client | `GPL-3.0` |
| **r1xo Server** | https://github.com/team-antimony/r1xo-server | `AGPL-3.0-or-later` |

## Third-party components

The `site/` web application is built with the following open-source packages (installed via `npm` and not vendored in git):

| Package | Upstream | License |
|---|---|---|
| `astro` & `@astrojs/cloudflare` | https://github.com/withastro/astro | MIT |
| `wrangler` (dev/deploy CLI) | https://github.com/cloudflare/workers-sdk | Apache-2.0 / MIT |
| `typescript` (dev toolchain) | https://github.com/microsoft/TypeScript | Apache-2.0 |
