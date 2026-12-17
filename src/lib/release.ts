import { useEffect, useState } from "react";

export const REPO = "joao-tambue/vitrine";
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases/latest`;

export type PackageId = "windows" | "deb" | "rpm" | "appimage";

export interface Asset {
  name: string;
  url: string;
  size: number;
}

export interface Release {
  version: string | null;
  date: string | null;
  assets: Partial<Record<PackageId | "sums", Asset>>;
  status: "loading" | "ready" | "unavailable";
}

const PATTERNS: Record<PackageId | "sums", RegExp> = {
  windows: /x64-setup\.exe$/i,
  deb: /_amd64\.deb$/i,
  rpm: /\.x86_64\.rpm$/i,
  appimage: /\.AppImage$/i,
  sums: /^SHA256SUMS/i,
};

interface GhAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

export function useRelease(): Release {
  const [release, setRelease] = useState<Release>({
    version: null,
    date: null,
    assets: {},
    status: "loading",
  });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      signal: ctrl.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data: { tag_name: string; published_at: string; assets: GhAsset[] }) => {
        const assets: Release["assets"] = {};
        for (const a of data.assets) {
          for (const [id, re] of Object.entries(PATTERNS)) {
            if (re.test(a.name)) {
              assets[id as PackageId] = { name: a.name, url: a.browser_download_url, size: a.size };
            }
          }
        }
        setRelease({
          version: data.tag_name.replace(/^v/, ""),
          date: data.published_at,
          assets,
          status: "ready",
        });
      })
      .catch((e) => {
        if (ctrl.signal.aborted) return;
        console.info("Vitrine: no published release found", e);
        setRelease((r) => ({ ...r, status: "unavailable" }));
      });
    return () => ctrl.abort();
  }, []);

  return release;
}

export type Os = "windows" | "linux" | "mac" | "mobile" | "unknown";

export function detectOs(): Os {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string; mobile?: boolean } };
  const ua = navigator.userAgent;
  if (nav.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(ua)) return "mobile";
  const p = (nav.userAgentData?.platform || navigator.platform || ua).toLowerCase();
  if (p.includes("win")) return "windows";
  if (p.includes("mac")) return "mac";
  if (p.includes("linux") || p.includes("x11") || p.includes("cros")) return "linux";
  return "unknown";
}

export function formatSize(bytes: number): string {
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}

export function fileName(id: PackageId, release: Release): string {
  const a = release.assets[id];
  if (a) return a.name;
  const v = release.version ?? "*";
  switch (id) {
    case "windows":
      return `Vitrine_${v}_x64-setup.exe`;
    case "deb":
      return `Vitrine_${v}_amd64.deb`;
    case "rpm":
      return `Vitrine-${v}-1.x86_64.rpm`;
    case "appimage":
      return `Vitrine_${v}_amd64.AppImage`;
  }
}

export function downloadUrl(id: PackageId, release: Release): string {
  return release.assets[id]?.url ?? RELEASES_URL;
}
