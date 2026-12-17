import { useLayoutEffect, useRef, useState } from "react";
import { DemoApp } from "./DemoApp";

type FrameId = "phone" | "tablet" | "laptop" | "browser" | "none";

const FRAMES: { id: FrameId; label: string; ar: number; slug: string }[] = [
  { id: "phone", label: "Telemóvel", ar: 0.486, slug: "phone-graphite" },
  { id: "tablet", label: "Tablet", ar: 0.77, slug: "tablet-silver" },
  { id: "laptop", label: "Portátil", ar: 1.72, slug: "laptop-midnight" },
  { id: "browser", label: "Browser", ar: 1.5, slug: "browser-light" },
  { id: "none", label: "Sem moldura", ar: 1.6, slug: "frameless" },
];

const BACKGROUNDS: { name: string; css: string }[] = [
  { name: "Slate", css: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)" },
  { name: "Sunset", css: "linear-gradient(135deg, #8a2387, #e94057, #f27121)" },
  { name: "Lagoon", css: "linear-gradient(135deg, #00c9ff, #92fe9d)" },
  { name: "Lilac", css: "linear-gradient(135deg, #a18cd1, #fbc2eb)" },
  { name: "Ember", css: "linear-gradient(135deg, #f12711, #f5af19)" },
  { name: "Mist", css: "#f2f3f5" },
  { name: "Ink", css: "#111318" },
];

const RATIOS: { id: string; w: number; h: number }[] = [
  { id: "9:16", w: 1080, h: 1920 },
  { id: "4:5", w: 1080, h: 1350 },
  { id: "1:1", w: 1080, h: 1080 },
  { id: "16:9", w: 1920, h: 1080 },
];

const PADDING = 0.11;

function fit(boxW: number, boxH: number, ar: number) {
  return boxW / boxH > ar ? { w: boxH * ar, h: boxH } : { w: boxW, h: boxW / ar };
}

export function Showcase() {
  const [frame, setFrame] = useState<FrameId>("phone");
  const [bg, setBg] = useState(BACKGROUNDS[0]);
  const [ratio, setRatio] = useState(RATIOS[1]);
  const boxRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 480, h: 560 });

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      setBox({ w: e.contentRect.width, h: e.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const f = FRAMES.find((x) => x.id === frame)!;
  const canvas = fit(box.w, box.h, ratio.w / ratio.h);
  const inner = Math.min(canvas.w, canvas.h) * PADDING * 2;
  const device = fit(canvas.w - inner, canvas.h - inner, f.ar);

  return (
    <figure className="showcase" aria-label="Pré-visualização interativa do Vitrine">
      <div className="stage" ref={boxRef}>
        <div
          className="canvas"
          style={{ width: canvas.w, height: canvas.h, background: bg.css }}
        >
          <span key={`a${frame}${ratio.id}`} className="crop tl" aria-hidden />
          <span key={`b${frame}${ratio.id}`} className="crop br" aria-hidden />
          <div
            className={`device device-${frame}`}
            style={{ width: device.w, height: device.h }}
          >
            <div className="bezel">
              {frame === "browser" && (
                <div className="browser-bar" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <span>o-teu-app.dev</span>
                </div>
              )}
              <div className="screen">
                <DemoApp />
              </div>
            </div>
            {frame === "laptop" && <div className="laptop-base" aria-hidden />}
          </div>
        </div>
      </div>

      <div className="controls">
        <div className="control-row" role="radiogroup" aria-label="Moldura">
          <span className="control-label">Moldura</span>
          {FRAMES.map((x) => (
            <button
              key={x.id}
              role="radio"
              aria-checked={frame === x.id}
              className={`chip${frame === x.id ? " active" : ""}`}
              onClick={() => setFrame(x.id)}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="control-row">
          <span className="control-label">Fundo</span>
          <div className="swatches" role="radiogroup" aria-label="Fundo">
            {BACKGROUNDS.map((b) => (
              <button
                key={b.name}
                role="radio"
                aria-checked={bg.name === b.name}
                aria-label={b.name}
                title={b.name}
                className={`swatch${bg.name === b.name ? " active" : ""}`}
                style={{ background: b.css }}
                onClick={() => setBg(b)}
              />
            ))}
          </div>
          <span className="control-label control-label-gap">Proporção</span>
          <div className="segmented" role="radiogroup" aria-label="Proporção">
            {RATIOS.map((r) => (
              <button
                key={r.id}
                role="radio"
                aria-checked={ratio.id === r.id}
                className={ratio.id === r.id ? "active" : ""}
                onClick={() => setRatio(r)}
              >
                {r.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="export-line">
        <span>{ratio.w}×{ratio.h}</span>
        <span>H.264</span>
        <span>{f.slug}</span>
        <span>{bg.name}</span>
      </figcaption>
    </figure>
  );
}
