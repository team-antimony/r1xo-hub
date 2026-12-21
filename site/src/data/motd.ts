export type AlertLevel = "warn" | "info";
export type ServiceState = "ok" | "degraded";

export interface MotdAlert {
  level: AlertLevel;
  label: string;
  time: string;
  text: string;
}

export interface MotdBullet {
  head: string;
  text: string;
}

export interface MotdRelease {
  version: string;
  title: string;
  date: string;
  lead: string;
  bullets: MotdBullet[];
}

export interface MotdPrevious {
  ver: string;
  date: string;
  note: string;
}

export interface MotdService {
  name: string;
  sub: string;
  state: ServiceState;
  label: string;
}

export interface MotdServer {
  name: string;
  addr: string;
  map: string;
  mode: string;
  players: number;
  max: number;
  ping?: number;
}

export interface MotdConfig {
  origin: string;
  broadcast: string;
  alerts: MotdAlert[];
  release: MotdRelease;
  previous: MotdPrevious[];
  services: MotdService[];
}

/**
 * Curated player-facing configuration for the in-game Notifications / MOTD feed
 * served at /api/motd.json and consumed by the local backend proxy.
 * Keep copy plain and end-user focused (no internal paths, flags, or debug info).
 */
export const MOTD_CONFIG: MotdConfig = {
  origin: "motd.imaginary.network",
  broadcast:
    "PUBLIC TESTING BRANCH - work in progress: expect bugs, crashes and resets. Please report any problems.",
  alerts: [
    {
      level: "info",
      label: "Notice",
      time: "Today",
      text: "Controller support is enabled by default. Press F8 in the lobby anytime to adjust bindings.",
    },
  ],
  release: {
    version: "0.8.0",
    title: "Weapons, Killstreaks & Private Matches",
    date: "2026-12-17",
    lead: "Major stability and gameplay pass across weapons, movement, killstreaks, networking, and private-match hosting.",
    bullets: [
      {
        head: "Weapons & stability",
        text: "Fixed alt-fire and underbarrel weapon swaps (such as Freedom, Destroyer, and attached grenade launchers or shotguns) so reloads and attachments stay intact, and fixed crashes on maps without breakable glass.",
      },
      {
        head: "Dive-to-Prone & hitboxes",
        text: "Added third-person Dive-to-Prone animations and aligned hitboxes across standing, crouching, aiming, jumping, mantling, and diving.",
      },
      {
        head: "Killstreaks & AI",
        text: "Reworked multiplayer killstreaks including EMP, UAV, Nuke, Predator, Sentry Gun, RC-XD, Care Package, AC-130, Harrier, Mortar, SR-71, and Attack Dogs for more reliable targeting and fewer edge-case glitches.",
      },
      {
        head: "Private matches & bots",
        text: "Added faster map switching inside private matches, expanded bot lobbies up to 18 players, and improved spawn handling in full rooms.",
      },
      {
        head: "Networking & pickups",
        text: "Enabled delta snapshots for smoother 18-player matches with lower bandwidth usage, fixed stuck Semtex and throwing or ballistic knife pickups, and restored proper equipment pickup icons.",
      },
      {
        head: "Welcome panel & notices",
        text: "Redesigned this in-game welcome panel with live release notes, cleaner wrapping, and support for remote notices and maintenance alerts.",
      },
      {
        head: "Profiles, localization & launcher",
        text: "Carried over older saved profiles automatically, updated shipped English text while keeping custom overrides, added native Linux/macOS launcher backend support, and added Desktop and Start Menu shortcuts.",
      },
    ],
  },
  previous: [
    {
      ver: "r1xo 0.7.4",
      date: "2026-12-13",
      note: "Restored the full English localization bundle (all 20,848 game strings) while preserving custom overrides, and switched to reproducible automated release builds.",
    },
    {
      ver: "r1xo 0.7.3",
      date: "2026-12-10",
      note: "Fixed alt-fire switching on Justice, Chaos, Providence, and Destiny; kept default attachments on Destroyer and special AK-47 variants; restored Flash Traps, Concussion Betties, grenade throwback, and thrown knife pickups.",
    },
    {
      ver: "r1xo 0.7.2",
      date: "2026-12-10",
      note: "Fixed stowed back weapons causing errors on switch and respawn, and shipped self-contained client packages out of the box.",
    },
    {
      ver: "r1xo 0.7.1",
      date: "2026-12-10",
      note: "Enabled Create-a-Class attachments and underbarrels in-game, Marathon unlimited sprint, working Nova Gas and Flashbangs, Sentry Gun targeting, Killhouse minimap alignment, and reload fixes.",
    },
    {
      ver: "r1xo 0.7.0",
      date: "2026-12-09",
      note: "Added built-in UI patching, scripts and minimaps for 14 multiplayer maps including Summit, Winner's Circle podiums, polished killstreaks, and Zombie Arena Coliseum support.",
    },
    {
      ver: "r1xo 0.6.4",
      date: "2026-12-09",
      note: "Improved client and server archive staging, synced launcher settings automatically into the game folder, and preserved Steam helper files across updates.",
    },
    {
      ver: "r1xo 0.6.3",
      date: "2026-12-09",
      note: "Prevented background processes from stalling lobby connections after closing the launcher, and renamed the primary button to Play Game.",
    },
    {
      ver: "r1xo 0.6.2",
      date: "2026-12-09",
      note: "Added in-place launcher self-updates, faster custom map downloads with live progress bars, standalone launcher packaging, and structured log exports.",
    },
  ],
  services: [
    {
      name: "Authentication",
      sub: "Sign-in & player profiles",
      state: "ok",
      label: "Online",
    },
    {
      name: "Master Server",
      sub: "Server browser & counts",
      state: "ok",
      label: "Online",
    },
    {
      name: "Relay Services",
      sub: "Presence, chat & invites",
      state: "ok",
      label: "Online",
    },
    {
      name: "Updates & Notices",
      sub: "News, alerts & downloads",
      state: "ok",
      label: "Online",
    },
  ],
};
