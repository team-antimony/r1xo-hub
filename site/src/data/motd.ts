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
    version: "0.9.1",
    title: "Zombies AI Overhaul, Battle City DMZ & MOTD Fixes",
    date: "2026-12-22",
    lead: "Major Cyborg Rising AI and effects overhaul, full Battle City DMZ gameplay update, and in-game Notifications fixes.",
    bullets: [
      {
        head: "Cyborg Rising AI & barricades",
        text: "Rebuilt window board tearing and vaulting so zombies, hounds, and roarers reach barricades cleanly, climb through without stalling, and spawn safely inside active zones.",
      },
      {
        head: "Glowing cyborg eyes & dismemberment",
        text: "Restored bolted actor effects for glowing cyborg eyes, mouths, hounds, and bosses alongside limb severing, crawlers, color variants, power-on lighting swaps, and black-hole extraction portal visuals.",
      },
      {
        head: "Zombies pacing, boxes & bleedout",
        text: "Fixed random mystery box locations, intel counts on the scoreboard, Round 1 and between-round breathing room, melee hit pacing, and monochrome blurred bleedout countdowns in Zombies and Zombie Arena.",
      },
      {
        head: "Battle City DMZ gameplay",
        text: "Added prematch drop-zone selection, map-wide ground loot and airdrops, 2-slot weapon swapping with real attachments, inventory drops, medkit hotkeys, rainstorm events, and live in-play counters.",
      },
      {
        head: "Notifications & MOTD polish",
        text: "Fixed release version detection in the in-game Notifications panel, improved Chromium rendering compatibility, and updated live changelog and server status feeds.",
      },
    ],
  },
  previous: [
    {
      ver: "r1xo 0.9.0",
      date: "2026-12-21",
      note: "Restored classic hip quick-swap animations and instant YY cancels, unlocked all playlists and custom co-op modes, added Steam Friends and P2P custom rooms, and completed Zombie Arena Island and Coliseum parity.",
    },
    {
      ver: "r1xo 0.8.0",
      date: "2026-12-17",
      note: "Fixed alt-fire and underbarrel weapon swaps, added Dive-to-Prone animations and aligned hitboxes, reworked killstreaks and bots, enabled delta snapshots, and expanded private-match hosting up to 18 players.",
    },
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
