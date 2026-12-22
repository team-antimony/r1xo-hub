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
    version: "0.9.0",
    title: "Zombies, Weapons & Steam Friends",
    date: "2026-12-21",
    lead: "Major gameplay, co-op, and social update across multiplayer, Zombies, Zombie Arena, and Steam integration.",
    bullets: [
      {
        head: "Weapons & animations",
        text: "Restored classic hip quick-swap animations, instant double-tap weapon cancels, smooth idle blends, and room weapon toggle sync.",
      },
      {
        head: "Zombies & Zombie Arena",
        text: "Completed a full gameplay pass covering Pack-a-Punch, revive health regen, Coliseum spawns and 3D scoreboards, Island random weather/hazard events, launch-tube intro, and glowing pickups.",
      },
      {
        head: "All playlists & custom modes",
        text: "Unlocked all playlists, maps, and modes at menu startup and added Survival, Zombie Siege, and Zombie Arena directly to Create Room.",
      },
      {
        head: "Destructibles & killcams",
        text: "Matched classic multiplayer vehicle and prop destruction behavior and restored the native killcam header, footer, and player card.",
      },
      {
        head: "Steam Friends & P2P rooms",
        text: "Replaced the second Friends tab with Steam Friends, added Steam P2P custom-room relaying with zero port forwarding, and improved Discord Rich Presence with localized map and mode names.",
      },
      {
        head: "DMZ & notifications",
        text: "Added Battle City DMZ room support with shrinking safe-zone compass markers, and updated this in-game Notifications panel with live Master Server and status feeds.",
      },
    ],
  },
  previous: [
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
