const DAYS = ["S", "T", "Q", "Q", "S", "S", "D"];
const BARS = [42, 68, 35, 80, 56, 92, 24];

const SESSIONS = [
  { t: "Corrida no Marginal", d: "5,2 km · 27 min", c: "#1E6B52" },
  { t: "Treino de força", d: "45 min · 6 exercícios", c: "#D9822B" },
  { t: "Bicicleta", d: "18 km · 52 min", c: "#3A6EA5" },
  { t: "Alongamentos", d: "15 min", c: "#9B5DE5" },
  { t: "Corrida leve", d: "3,1 km · 19 min", c: "#1E6B52" },
  { t: "Natação", d: "1 200 m · 35 min", c: "#3A6EA5" },
];

export function DemoApp() {
  return (
    <div className="demo" aria-hidden>
      <aside className="demo-side">
        <b />
        <i className="on" />
        <i />
        <i />
        <i />
      </aside>
      <div className="demo-main">
        <header className="demo-head">
          <div>
            <small>Terça, 16 dez</small>
            <strong>Esta semana</strong>
          </div>
          <span className="demo-avatar" />
        </header>

        <section className="demo-card">
          <div className="demo-stat">
            <strong>4 h 12</strong>
            <small>+18% que a anterior</small>
          </div>
          <div className="demo-bars">
            {BARS.map((h, i) => (
              <div key={i} className="demo-bar">
                <span style={{ height: `${h}%`, animationDelay: `${i * 90}ms` }} />
                <small>{DAYS[i]}</small>
              </div>
            ))}
          </div>
        </section>

        <div className="demo-list">
          <div className="demo-scroll">
            {[...SESSIONS, ...SESSIONS].map((s, i) => (
              <div key={i} className={`demo-row${i === 1 ? " tap" : ""}`}>
                <span className="dot" style={{ background: s.c }} />
                <div>
                  <strong>{s.t}</strong>
                  <small>{s.d}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
