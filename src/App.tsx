import { useMemo } from "react";
import { Showcase } from "./components/Showcase";
import { Downloads, primaryPackage } from "./components/Downloads";
import { ArrowIcon, DownloadIcon, Logo } from "./components/Icons";
import {
  REPO_URL,
  detectOs,
  downloadUrl,
  formatSize,
  useRelease,
  type Os,
  type Release,
} from "./lib/release";

const OS_NAME = { windows: "Windows", linux: "Linux" } as const;

function HeroCta({ release, os }: { release: Release; os: Os }) {
  const pkg = primaryPackage(os);

  if (!pkg) {
    return (
      <div className="cta">
        <a className="btn btn-primary btn-lg" href="#baixar">
          <DownloadIcon />
          Ver downloads
        </a>
        <p className="cta-note">
          {os === "mac"
            ? "Disponível para Windows e Linux. O macOS ainda não tem instalador."
            : os === "mobile"
              ? "O Vitrine é uma app de computador, para Windows e Linux."
              : "Disponível para Windows e Linux."}
        </p>
      </div>
    );
  }

  const asset = release.assets[pkg];
  return (
    <div className="cta">
      <div className="cta-buttons">
        <a className="btn btn-primary btn-lg" href={downloadUrl(pkg, release)}>
          <DownloadIcon />
          Baixar para {OS_NAME[os as "windows" | "linux"]}
        </a>
        <a className="btn btn-ghost btn-lg" href="#baixar">
          {os === "linux" ? "Outros formatos" : "Outros sistemas"}
        </a>
      </div>
      <p className="cta-note mono">
        {asset
          ? `${asset.name} · ${formatSize(asset.size)}`
          : os === "windows"
            ? "Windows 10 e 11 · instalador .exe"
            : "Ubuntu e Debian · pacote .deb"}
      </p>
    </div>
  );
}

export function App() {
  const release = useRelease();
  const os = useMemo(detectOs, []);

  return (
    <>
      <a className="skip" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <header className="nav">
        <a className="brand" href="#" aria-label="Vitrine, início">
          <Logo />
          <span>Vitrine</span>
        </a>
        <nav aria-label="Principal">
          <a href="#o-que-faz">O que faz</a>
          <a href="#perguntas">Perguntas</a>
          <a href={REPO_URL}>
            GitHub <ArrowIcon />
          </a>
          <a className="btn btn-small btn-primary" href="#baixar">
            Baixar
          </a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">App de computador para Windows e Linux</p>
            <h1>
              Do ecrã
              <br />
              <em>à montra.</em>
            </h1>
            <p className="lede">
              O Vitrine pega numa gravação de ecrã e põe-na dentro de um telemóvel, tablet,
              portátil ou janela de browser, com o fundo e a proporção que escolheres. Sai um MP4
              pronto para a loja de apps, o LinkedIn ou o README do projeto.
            </p>
            <HeroCta release={release} os={os} />
          </div>
          <Showcase />
        </section>

        <section className="features" id="o-que-faz" aria-labelledby="o-que-faz-title">
          <div className="section-head">
            <h2 id="o-que-faz-title">O que faz</h2>
            <p>
              Tudo corre no teu computador, com o FFmpeg. Nenhum vídeo sai da máquina.
            </p>
          </div>

          <dl className="spec">
            <div>
              <dt>Gravar</dt>
              <dd>
                <p>
                  Ecrã inteiro ou uma só janela. No Windows, o Vitrine encolhe-se numa pílula
                  sempre visível que não aparece na gravação.
                </p>
                <p className="aside">
                  No Linux grava em sessões X11 e Wayland. No Wayland, o próprio sistema pergunta
                  o que partilhar.
                </p>
              </dd>
            </div>
            <div>
              <dt>Importar</dt>
              <dd>
                <p>
                  Arrasta qualquer vídeo que o FFmpeg leia: MOV, MKV, HEVC, ProRes, 10 bits. A
                  exportação lê sempre o ficheiro original.
                </p>
              </dd>
            </div>
            <div>
              <dt>Molduras</dt>
              <dd>
                <p>
                  11 molduras desenhadas em código: telemóveis, tablets, portáteis e janelas de
                  browser, ao alto ou deitadas. Ou nenhuma moldura, só cantos arredondados e
                  sombra.
                </p>
                <p className="aside">
                  Tens mockups em PNG? Aponta o Vitrine para a pasta: ele encontra o ecrã
                  transparente e o raio dos cantos de cada um.
                </p>
              </dd>
            </div>
            <div>
              <dt>Enquadrar</dt>
              <dd>
                <p>
                  Fundo sólido ou em gradiente, margem, recorte e proporção: 9:16, 4:5, 3:4, 1:1
                  ou 16:9.
                </p>
              </dd>
            </div>
            <div>
              <dt>Cortar</dt>
              <dd>
                <p>Linha do tempo com pontos de entrada e saída que arrastas, e atalhos:</p>
                <ul className="keys">
                  <li>
                    <kbd>Espaço</kbd> reproduzir
                  </li>
                  <li>
                    <kbd>←</kbd>
                    <kbd>→</kbd> uma imagem
                  </li>
                  <li>
                    <kbd>Shift</kbd>+<kbd>←</kbd> 5 segundos
                  </li>
                  <li>
                    <kbd>I</kbd>
                    <kbd>O</kbd> entrada e saída
                  </li>
                </ul>
              </dd>
            </div>
            <div>
              <dt>Exportar</dt>
              <dd>
                <p>
                  MP4 em H.264, a 720p, 1080p ou 4K, com progresso ao vivo. A pré-visualização e
                  o FFmpeg usam as mesmas medidas: o que vês é o que sai.
                </p>
              </dd>
            </div>
          </dl>
        </section>

        <Downloads release={release} os={os} />

        <section className="faq" id="perguntas" aria-labelledby="perguntas-title">
          <div className="section-head">
            <h2 id="perguntas-title">Perguntas</h2>
          </div>
          <div className="faq-list">
            <details>
              <summary>O Windows diz que protegeu o computador. E agora?</summary>
              <p>
                O instalador ainda não tem assinatura digital, por isso o SmartScreen avisa.
                Carrega em <b>Mais informações</b> e depois em <b>Executar mesmo assim</b>. Se
                quiseres confirmar que o ficheiro é o publicado, compara-o com o SHA256SUMS da
                release.
              </p>
            </details>
            <details>
              <summary>Porque é que preciso do FFmpeg?</summary>
              <p>
                É o FFmpeg que grava o ecrã, lê os vídeos e escreve o MP4 final. O Vitrine
                procura-o no <code>PATH</code> e nas pastas habituais (WinGet, Scoop, Chocolatey,{" "}
                <code>C:\ffmpeg\bin</code>). O pacote .deb instala-o sozinho.
              </p>
            </details>
            <details>
              <summary>A gravação funciona no Wayland?</summary>
              <p>
                Sim, através do portal de captura do sistema e do PipeWire, que o GNOME e o KDE
                já trazem. Da primeira vez o sistema pergunta que ecrã ou janela partilhar; a
                seguir, o Vitrine pode gravar a mesma fonte sem perguntar outra vez.
              </p>
            </details>
            <details>
              <summary>Grava áudio?</summary>
              <p>
                Ainda não. As gravações de ecrã saem sem som, mas os vídeos importados mantêm a
                faixa de áudio.
              </p>
            </details>
            <details>
              <summary>Quanto custa?</summary>
              <p>
                Nada. O Vitrine é gratuito e o código está no{" "}
                <a href={REPO_URL}>GitHub</a>.
              </p>
            </details>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">
          <Logo size={22} />
          <span>Vitrine</span>
        </div>
        <p>
          Feito com Tauri, React e FFmpeg. Inspirado no{" "}
          <a href="https://github.com/IldySilva/xowcase">XowCase</a>.
        </p>
        <a href={REPO_URL}>
          Código no GitHub <ArrowIcon />
        </a>
      </footer>
    </>
  );
}
