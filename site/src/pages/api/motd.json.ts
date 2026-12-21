import type { APIRoute } from "astro";
import { MOTD_CONFIG, type MotdServer, type MotdService } from "../../data/motd";
import { getLiveReleases } from "../../data/releases";

export const prerender = false;

const DEFAULT_MASTER_BASE = "https://master.imaginary.network";
const UPSTREAM_TIMEOUT_MS = 3_500;
const MAX_SERVERS = 24;

interface MasterServerEntry {
  hostname?: string;
  mapname?: string;
  gametype?: string;
  humans?: number;
  clients?: number;
  maxclients?: number;
  address?: string;
}

const MODE_LABELS: Record<string, string> = {
  war: "TDM",
  dm: "FFA",
  dom: "DOM",
  sd: "S&D",
  conf: "KC",
  cha: "CHA",
  hq: "HQ",
  koth: "HP",
  ctf: "CTF",
  sab: "SAB",
  dd: "DEM",
  zm: "ZM",
  zarena: "ZARENA",
  coop: "CO-OP",
  dmz: "DMZ",
  gun: "GUN",
  oic: "OIC",
  infect: "INF",
};

function stripCodColors(raw: string | undefined): string {
  return String(raw ?? "").replace(/\^[0-9a-zA-Z:;<=>?]/g, "").trim();
}

function toMotdServer(entry: MasterServerEntry): MotdServer | null {
  const addr = String(entry.address ?? "").trim();
  if (!addr) return null;
  const rawMode = String(entry.gametype ?? "").trim().toLowerCase();
  const mode = MODE_LABELS[rawMode] || rawMode.toUpperCase() || "MP";
  const max = Math.max(0, Number(entry.maxclients ?? 0) || 0);
  const count =
    typeof entry.humans === "number"
      ? entry.humans
      : typeof entry.clients === "number"
        ? entry.clients
        : 0;
  return {
    name: stripCodColors(entry.hostname) || addr,
    addr,
    map: String(entry.mapname ?? "").trim() || "unknown",
    mode,
    players: Math.max(0, Math.min(count, max || count)),
    max,
  };
}

export const GET: APIRoute = async ({ locals }) => {
  const masterBase = (
    locals.runtime?.env?.MASTER_HTTP_BASE || DEFAULT_MASTER_BASE
  ).replace(/\/+$/, "");

  let masterOnline = false;
  let servers: MotdServer[] = [];

  try {
    const [healthRes, serversRes] = await Promise.all([
      fetch(`${masterBase}/health`, {
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        headers: { Accept: "application/json" },
      }),
      fetch(`${masterBase}/api/v1/servers`, {
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        headers: { Accept: "application/json" },
      }),
    ]);

    if (healthRes.ok) {
      masterOnline = true;
    }
    if (serversRes.ok) {
      const payload = (await serversRes.json()) as {
        servers?: MasterServerEntry[];
      };
      if (Array.isArray(payload?.servers)) {
        servers = payload.servers
          .map(toMotdServer)
          .filter((s): s is MotdServer => s !== null)
          .slice(0, MAX_SERVERS);
        masterOnline = true;
      }
    }
  } catch (error) {
    console.error(
      JSON.stringify({
        event: "motd_master_fetch_failed",
        error: error instanceof Error ? error.message : String(error),
      }),
    );
  }

  let latestClientVersion = MOTD_CONFIG.release.version;
  try {
    const live = await getLiveReleases();
    if (live?.client?.version) {
      latestClientVersion = live.client.version;
    }
  } catch {
    // Keep static configured release version.
  }

  const services: MotdService[] = MOTD_CONFIG.services.map((svc) => {
    if (svc.name === "Master Server" && !masterOnline) {
      return { ...svc, state: "degraded", label: "Offline" };
    }
    return svc;
  });

  const primaryAlert = MOTD_CONFIG.alerts[0] ?? null;

  const body = {
    schema: 1,
    generatedAt: new Date().toISOString(),
    origin: MOTD_CONFIG.origin,
    latest: {
      client: latestClientVersion,
    },
    broadcast: MOTD_CONFIG.broadcast,
    motd: primaryAlert
      ? {
          title: primaryAlert.label,
          body: primaryAlert.text,
          level: primaryAlert.level,
        }
      : null,
    alerts: MOTD_CONFIG.alerts,
    release: MOTD_CONFIG.release,
    previous: MOTD_CONFIG.previous,
    services,
    servers,
  };

  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=15, s-maxage=30",
      "X-Content-Type-Options": "nosniff",
    },
  });
};
