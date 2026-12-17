import { useState } from "react";
import {
  type Os,
  type PackageId,
  type Release,
  RELEASES_URL,
  downloadUrl,
  fileName,
  formatSize,
} from "../lib/release";
import { CopyIcon, CheckIcon, LinuxIcon, WindowsIcon, AppleIcon, DownloadIcon } from "./Icons";

interface Pkg {
  id: PackageId;
  os: "windows" | "linux";
  system: string;
  kind: string;
  note: string;
  command: (file: string) => string;
}

const PACKAGES: Pkg[] = [
  {
    id: "windows",
    os: "windows",
    system: "Windows 10 e 11",
    kind: "Instalador .exe",
    note: "Instala só para o teu utilizador, sem pedir administrador. Precisa do FFmpeg:",
    command: () => "winget install Gyan.FFmpeg",
  },
  {
    id: "deb",
    os: "linux",
    system: "Ubuntu, Debian, Mint, Pop!_OS",
    kind: "Pacote .deb",
    note: "Instala o FFmpeg como dependência.",
    command: (f) => `sudo apt install ./${f}`,
  },
  {
    id: "rpm",
    os: "linux",
    system: "Fedora, openSUSE",
    kind: "Pacote .rpm",
    note: "O FFmpeg completo vem do RPM Fusion (Fedora) ou do Packman (openSUSE).",
    command: (f) => `sudo dnf install ./${f}`,
  },
  {
    id: "appimage",
    os: "linux",
    system: "Qualquer distribuição Linux",
    kind: "AppImage",
    note: "Não instala nada: dá permissão de execução e abre. Precisa do FFmpeg do sistema.",
    command: (f) => `chmod +x ${f} && ./${f}`,
  },
];

export function primaryPackage(os: Os): PackageId | null {
  if (os === "windows") return "windows";
  if (os === "linux") return "deb";
  return null;
}

function CopyCommand({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="command">
      <code>
        <span className="prompt" aria-hidden>
          {text.startsWith("winget") ? ">" : "$"}
        </span>
        {text}
      </code>
      <button
        className="copy"
        aria-label={copied ? "Comando copiado" : "Copiar comando"}
        onClick={() => {
          navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          });
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </div>
  );
}

export function Downloads({ release, os }: { release: Release; os: Os }) {
  const mine = os === "windows" || os === "linux" ? os : null;
  const sums = release.assets.sums;

  return (
    <section className="downloads" id="baixar" aria-labelledby="baixar-title">
      <div className="section-head">
        <h2 id="baixar-title">Baixar</h2>
        <p className="release-meta">
          {release.status === "ready" && release.version ? (
            <>
              Versão <b>{release.version}</b>
              {release.date && (
                <>
                  {" · "}
                  {new Date(release.date).toLocaleDateString("pt", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </>
              )}
            </>
          ) : release.status === "loading" ? (
            "A procurar a versão mais recente…"
          ) : (
            <>
              Os ficheiros estão na <a href={RELEASES_URL}>página de releases do GitHub</a>.
            </>
          )}
        </p>
      </div>

      <div className="pkg-list">
        {PACKAGES.map((p) => {
          const file = fileName(p.id, release);
          const asset = release.assets[p.id];
          const highlighted = mine === p.os && (p.os === "windows" || p.id === "deb");
          return (
            <article key={p.id} className={`pkg${highlighted ? " pkg-mine" : ""}`}>
              <div className="pkg-os">
                {p.os === "windows" ? <WindowsIcon /> : <LinuxIcon />}
              </div>
              <div className="pkg-body">
                <h3>
                  {p.system}
                  {highlighted && <span className="tag">O teu sistema</span>}
                </h3>
                <p className="pkg-file">
                  <span>{p.kind}</span>
                  <code>{file}</code>
                  {asset && <span>{formatSize(asset.size)}</span>}
                </p>
                <p className="pkg-note">{p.note}</p>
                <CopyCommand text={p.command(file)} />
              </div>
              <a
                className={`btn ${highlighted ? "btn-primary" : "btn-ghost"} pkg-btn`}
                href={downloadUrl(p.id, release)}
              >
                <DownloadIcon />
                Baixar
              </a>
            </article>
          );
        })}

        <article className="pkg pkg-muted">
          <div className="pkg-os">
            <AppleIcon />
          </div>
          <div className="pkg-body">
            <h3>macOS</h3>
            <p className="pkg-note">
              Ainda sem instalador. O editor já corre no macOS (só importa vídeos, não grava) se o
              compilares a partir do código.
            </p>
          </div>
        </article>
      </div>

      <p className="checksum">
        Confere os ficheiros com{" "}
        {sums ? <a href={sums.url}>SHA256SUMS</a> : <code>SHA256SUMS</code>}, publicado em cada
        release.
      </p>
    </section>
  );
}
