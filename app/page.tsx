"use client";

import { useCallback, useEffect, useState } from "react";

/* ─────────────────────────────────────────────────────────────
   STAGE METADATA
   ───────────────────────────────────────────────────────────── */

const STAGES = [
  { code: "STAGE_01", short: "УТГА",     en: "CONCEPT" },
  { code: "STAGE_02", short: "БҮТЭЦ",    en: "CLASS_DIAGRAM" },
  { code: "STAGE_03", short: "ЖИШЭЭ",    en: "EXAMPLE_UML" },
  { code: "STAGE_04", short: "АМЬДРАЛ",  en: "REAL_WORLD" },
] as const;

/* ─────────────────────────────────────────────────────────────
   ROOT
   ───────────────────────────────────────────────────────────── */

export default function Home() {
  const [stage, setStage] = useState(0);
  const total = STAGES.length;

  const next = useCallback(() => setStage((s) => Math.min(total - 1, s + 1)), [total]);
  const prev = useCallback(() => setStage((s) => Math.max(0, s - 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        setStage(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <div className="relative h-screen w-screen overflow-hidden flex flex-col bg-bg">
      <div className="absolute inset-0 z-0 vignette pointer-events-none" />
      <div className="absolute inset-0 z-0 cyber-grid pointer-events-none" />

      <Header stage={stage} />

      <main className="relative z-10 flex-1 px-8 py-4 overflow-hidden">
        <div key={stage} className="h-full fade-in">
          {stage === 0 && <StageConcept />}
          {stage === 1 && <StageClassDiagram />}
          {stage === 2 && <StageExampleDiagram />}
          {stage === 3 && <StageRealWorld />}
        </div>
      </main>

      <Footer stage={stage} total={total} onPrev={prev} onNext={next} />

      <div className="absolute inset-0 z-50 scanlines scanline-sweep pointer-events-none" />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   HEADER + FOOTER
   ───────────────────────────────────────────────────────────── */

function Header({ stage }: { stage: number }) {
  return (
    <header className="relative z-20 flex items-center justify-between px-8 py-3 border-b border-neon-cyan/20 backdrop-blur-sm">
      <div className="flex items-center gap-3 font-display text-[11px] tracking-[0.3em]">
        <span className="neon-text-cyan">◆</span>
        <span className="neon-text-cyan">ADAPTER//PATTERN.OS</span>
        <span className="text-muted">/</span>
        <span className="text-muted flicker">v.0xAD4P73R</span>
      </div>

      <div className="flex items-center gap-3 font-display text-[11px] tracking-[0.3em]">
        <span className="text-muted">SESSION</span>
        <span className="neon-text-pink">{STAGES[stage].code}</span>
        <span className="text-muted">::</span>
        <span className="neon-text-cyan">{STAGES[stage].en}</span>
      </div>

      <div className="flex items-center gap-3 font-display text-[11px] tracking-[0.3em]">
        <span className="w-2 h-2 rounded-full bg-neon-green pulse-soft inline-block" />
        <span className="neon-text-green">ONLINE</span>
        <span className="text-muted">/</span>
        <span className="text-muted">UB.MN</span>
      </div>
    </header>
  );
}

function Footer({
  stage, total, onPrev, onNext,
}: { stage: number; total: number; onPrev: () => void; onNext: () => void }) {
  return (
    <footer className="relative z-20 flex items-center justify-between gap-6 px-8 py-3 border-t border-neon-cyan/20 backdrop-blur-sm">
      <button onClick={onPrev} disabled={stage === 0} className="cyber-btn">
        <span>◀</span><span>BACK</span>
      </button>

      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          {STAGES.map((s, i) => (
            <div
              key={s.code}
              className={`stage-pip ${i === stage ? "active" : i < stage ? "done" : ""}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2 font-display text-[10px] tracking-[0.3em] text-muted">
          <span>STAGE</span>
          <span className="neon-text-cyan">{String(stage + 1).padStart(2, "0")}</span>
          <span>/</span>
          <span>{String(total).padStart(2, "0")}</span>
          <span>·</span>
          <span className="neon-text-pink">{STAGES[stage].short}</span>
          <span className="text-muted/60">[← →]</span>
        </div>
      </div>

      <button onClick={onNext} disabled={stage === total - 1} className="cyber-btn cyber-btn-pink">
        <span>NEXT</span><span>▶</span>
      </button>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 1 — CONCEPT
   ───────────────────────────────────────────────────────────── */

const KEY_POINTS = [
  {
    tag: "PROP_01 // ХОЛБОЛТ",
    title: "ХОЁР ИНТЕРФЕЙСИЙГ ХОЛБОНО",
    body: "Хоорондоо нийцэхгүй хоёр API-г \"орчуулагч\" болж зуучилж, нэгэн зэрэг ажиллах боломж олгоно.",
    color: "cyan",
  },
  {
    tag: "PROP_02 // OPEN/CLOSED",
    title: "ХУУЧИН КОДЫГ ХАЛДАЛГҮЙ",
    body: "Adaptee классын дотоод кодыг өөрчлөхгүйгээр шинэ системд нэгтгэдэг.",
    color: "pink",
  },
  {
    tag: "PROP_03 // WRAPPER",
    title: "БҮРХҮҮЛИЙН ҮҮРЭГТЭЙ",
    body: "Adapter target интерфейсийг хэрэгжүүлж, дотроо adaptee-г \"боож\" дамжуулна.",
    color: "yellow",
  },
  {
    tag: "PROP_04 // VARIANT",
    title: "ХОЁР ХЭЛБЭР",
    body: "Object-adapter (composition) ба class-adapter (inheritance) гэсэн хоёр төрөлтэй.",
    color: "violet",
  },
] as const;

function StageConcept() {
  return (
    <div className="h-full grid grid-cols-12 gap-6">
      <section className="col-span-7 flex flex-col gap-3 min-h-0">
        <div>
          <div className="font-display text-[10px] tracking-[0.4em] text-muted">
            &gt; STRUCTURAL · БҮТЦИЙН ХЭВ ШИНЖ
          </div>
          <h1
            className="font-display font-black text-[88px] leading-none neon-text-cyan glitch mt-1"
            data-text="АДАПТЕР"
          >
            АДАПТЕР
          </h1>
          <h2 className="font-display text-2xl tracking-[0.25em] neon-text-pink mt-1">
            ADAPTER · PATTERN
          </h2>
        </div>

        <div className="cyber-card corner-frame p-5 fade-in">
          <div className="flex items-baseline gap-3 mb-2">
            <span className="font-display text-[10px] tracking-[0.3em] neon-text-yellow">
              // ТОДОРХОЙЛОЛТ
            </span>
            <span className="font-display text-[10px] tracking-[0.3em] text-muted">
              DEFINITION
            </span>
          </div>
          <p className="font-mono text-[14px] leading-7 text-foreground">
            Адаптер хэв шинж нь{" "}
            <span className="neon-text-cyan">хоорондоо нийцэхгүй интерфейстэй</span>{" "}
            объектуудыг{" "}
            <span className="neon-text-pink">хамтран ажиллуулах</span>{" "}
            боломж олгодог{" "}
            <span className="neon-text-yellow">бүтцийн загварчлалын</span>{" "}
            хэв шинж юм.
          </p>
          <p className="mt-3 font-mono text-[11px] text-muted italic cursor">
            &quot;A structural pattern that lets objects with incompatible interfaces collaborate&quot;
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {KEY_POINTS.map((p, i) => {
            const c = COLOR_MAP[p.color];
            return (
              <div
                key={p.tag}
                className={`cyber-card ${c.card} corner-frame ${c.frame} p-3.5 slide-in`}
                style={{ animationDelay: `${i * 0.1 + 0.1}s` }}
              >
                <div className={`font-display text-[10px] tracking-[0.3em] mb-1.5 ${c.text}`}>
                  {p.tag}
                </div>
                <h3 className="font-display text-[13px] tracking-[0.08em] mb-1 text-foreground">
                  {p.title}
                </h3>
                <p className="font-mono text-[11px] leading-[1.55] text-muted">{p.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="col-span-5 flex items-center justify-center min-h-0">
        <ConceptVisualization />
      </section>
    </div>
  );
}

function ConceptVisualization() {
  return (
    <svg viewBox="0 0 460 540" className="w-full max-w-md max-h-full">
      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"  stopColor="#fde047" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cyTop" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"  stopColor="rgba(0,240,255,0.35)" />
          <stop offset="100%" stopColor="rgba(0,240,255,0)" />
        </linearGradient>
        <linearGradient id="pkBot" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%"  stopColor="rgba(255,43,209,0)" />
          <stop offset="100%" stopColor="rgba(255,43,209,0.35)" />
        </linearGradient>
      </defs>

      <circle cx="230" cy="280" r="200" fill="url(#centerGlow)" />

      {/* outer rings — sci-fi targeting */}
      <circle cx="230" cy="280" r="220" fill="none" stroke="#00f0ff" strokeOpacity="0.15" strokeDasharray="2 8" />
      <circle cx="230" cy="280" r="150" fill="none" stroke="#ff2bd1" strokeOpacity="0.18" strokeDasharray="2 6" />

      {/* CLIENT (top, cyan circle) */}
      <g className="float-y">
        <circle cx="230" cy="90" r="58" fill="rgba(2,3,10,0.85)" stroke="#00f0ff" strokeWidth="2"
                style={{ filter: "drop-shadow(0 0 10px rgba(0,240,255,0.55))" }} />
        <circle cx="230" cy="90" r="46" fill="url(#cyTop)" stroke="#00f0ff" strokeOpacity="0.3" />
        <text x="230" y="86" textAnchor="middle" fill="#00f0ff" fontFamily="Orbitron, monospace"
              fontSize="13" fontWeight="700" letterSpacing="3">CLIENT</text>
        <text x="230" y="102" textAnchor="middle" fill="#00f0ff" fontSize="9" letterSpacing="2"
              fontFamily="Geist Mono, monospace">ҮЙЛЧЛҮҮЛЭГЧ</text>
      </g>

      {/* ADAPTER (middle, yellow hexagon) */}
      <g>
        <polygon
          points="230,200 305,243 305,330 230,372 155,330 155,243"
          fill="rgba(2,3,10,0.92)"
          stroke="#fde047"
          strokeWidth="2"
          style={{ filter: "drop-shadow(0 0 12px rgba(253,224,71,0.55))" }}
        />
        <polygon
          points="230,222 290,256 290,318 230,352 170,318 170,256"
          fill="none" stroke="#fde047" strokeOpacity="0.4"
        />
        {/* corner studs */}
        {[
          [230,200],[305,243],[305,330],[230,372],[155,330],[155,243]
        ].map(([cx,cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3" fill="#fde047" />
        ))}
        <text x="230" y="278" textAnchor="middle" fill="#fde047" fontFamily="Orbitron, monospace"
              fontSize="16" fontWeight="900" letterSpacing="4">ADAPTER</text>
        <text x="230" y="298" textAnchor="middle" fill="#fde047" fontSize="11" letterSpacing="2.5"
              fontFamily="Orbitron, monospace">АДАПТЕР</text>
        <text x="230" y="320" textAnchor="middle" fill="#fde047" fontSize="9" opacity="0.65"
              fontFamily="Geist Mono, monospace">// wrapper / орчуулагч</text>
      </g>

      {/* ADAPTEE (bottom, pink square) */}
      <g className="float-y" style={{ animationDelay: "1.4s" }}>
        <rect x="160" y="420" width="140" height="90" fill="rgba(2,3,10,0.85)"
              stroke="#ff2bd1" strokeWidth="2"
              style={{ filter: "drop-shadow(0 0 10px rgba(255,43,209,0.55))" }} />
        <rect x="170" y="430" width="120" height="70" fill="url(#pkBot)" stroke="#ff2bd1" strokeOpacity="0.3" />
        <text x="230" y="460" textAnchor="middle" fill="#ff2bd1" fontFamily="Orbitron, monospace"
              fontSize="13" fontWeight="700" letterSpacing="3">ADAPTEE</text>
        <text x="230" y="478" textAnchor="middle" fill="#ff2bd1" fontSize="9" letterSpacing="2"
              fontFamily="Geist Mono, monospace">ХУУЧИН КЛАСС</text>
        <text x="230" y="494" textAnchor="middle" fill="#ff2bd1" opacity="0.65" fontSize="9"
              fontFamily="Geist Mono, monospace">// legacy</text>
      </g>

      {/* connectors */}
      <line x1="230" y1="148" x2="230" y2="200" stroke="#00f0ff" strokeWidth="1.6" className="dash-flow" />
      <line x1="230" y1="372" x2="230" y2="420" stroke="#ff2bd1" strokeWidth="1.6" className="dash-flow" />

      <text x="244" y="178" fill="#00f0ff" fontSize="10" fontFamily="Geist Mono, monospace">request()</text>
      <text x="244" y="402" fill="#ff2bd1" fontSize="10" fontFamily="Geist Mono, monospace">specificRequest()</text>

      {/* flanking labels */}
      <g fontFamily="Geist Mono, monospace" fontSize="8" fill="#6c7a92">
        <text x="20" y="280">{"<incompatible>"}</text>
        <text x="370" y="280">{"<wrapped>"}</text>
        <text x="60" y="40">// 0xC417N7</text>
        <text x="320" y="535">// 0x4D4P733</text>
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 2 — CLASS DIAGRAM
   ───────────────────────────────────────────────────────────── */

const ROLES = [
  { id: "CLIENT",  code: "0x01", title: "ҮЙЛЧЛҮҮЛЭГЧ",        body: "Зөвхөн Target интерфейсээр дамжуулан үйлчилгээ хүсэгч код.",     color: "cyan"   },
  { id: "TARGET",  code: "0x02", title: "ЗОРИЛТОТ ИНТЕРФЕЙС",  body: "Client-ийн хүлээж буй стандарт интерфейс / abstract class.",  color: "yellow" },
  { id: "ADAPTER", code: "0x03", title: "АДАПТЕР КЛАСС",        body: "Target-г хэрэгжүүлж, доторх Adaptee-г wrap хийж дамжуулна.",  color: "violet" },
  { id: "ADAPTEE", code: "0x04", title: "ДАСАН ЗОХИЦОХ",         body: "Хуучин эсвэл нийцэхгүй интерфейстэй (legacy / 3rd-party) объект.", color: "pink"   },
] as const;

function StageClassDiagram() {
  return (
    <div className="h-full grid grid-cols-12 gap-6">
      <section className="col-span-8 flex flex-col min-h-0">
        <div className="mb-2">
          <div className="font-display text-[10px] tracking-[0.4em] text-muted">
            &gt; UML // КЛАСС ДИАГРАМ
          </div>
          <h1 className="font-display font-black text-5xl neon-text-cyan glitch mt-1" data-text="БҮТЭЦ">
            БҮТЭЦ
          </h1>
          <p className="font-mono text-xs text-muted mt-1">
            CLASS_DIAGRAM // GENERIC ADAPTER STRUCTURE
          </p>
        </div>
        <div className="cyber-card corner-frame flex-1 p-4 flex items-center justify-center min-h-0">
          <UmlGenericDiagram />
        </div>
      </section>

      <aside className="col-span-4 flex flex-col gap-3 min-h-0">
        <h3 className="font-display text-[11px] tracking-[0.3em] text-muted">
          // ОРОЛЦОГЧ КЛАСС
        </h3>
        {ROLES.map((r, i) => {
          const c = COLOR_MAP[r.color];
          return (
            <div
              key={r.id}
              className={`cyber-card ${c.card} corner-frame ${c.frame} p-3 slide-in`}
              style={{ animationDelay: `${i * 0.12 + 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`font-display text-[10px] tracking-[0.3em] ${c.text}`}>{r.id}</span>
                <span className="font-mono text-[9px] text-muted">{r.code}</span>
              </div>
              <h4 className="font-display text-[14px] tracking-[0.1em] text-foreground">{r.title}</h4>
              <p className="font-mono text-[11px] leading-[1.55] text-muted mt-1">{r.body}</p>
            </div>
          );
        })}
      </aside>
    </div>
  );
}

function UmlGenericDiagram() {
  return (
    <svg viewBox="0 0 1100 480" className="w-full h-auto max-h-full">
      <SvgMarkers />

      {/* TARGET top center */}
      <UmlBox x={400} y={20}  w={300} h={140} title="TARGET"  subtitle="<<interface>>"   lines={["+ request(): void"]}                                  color="yellow" />
      {/* CLIENT bottom-left */}
      <UmlBox x={40}  y={290} w={240} h={140} title="CLIENT"  subtitle="ҮЙЛЧЛҮҮЛЭГЧ"     lines={["+ doWork(): void", "  // calls target.request()"]} color="cyan" />
      {/* ADAPTER bottom-center */}
      <UmlBox x={400} y={290} w={300} h={140} title="ADAPTER" subtitle="АДАПТЕР"          lines={["- adaptee: Adaptee", "+ request(): void"]}        color="violet" />
      {/* ADAPTEE bottom-right */}
      <UmlBox x={820} y={290} w={260} h={140} title="ADAPTEE" subtitle="LEGACY"           lines={["+ specificRequest()"]}                              color="pink" />

      {/* Client → Target uses */}
      <line x1="160" y1="290" x2="475" y2="160" stroke="#00f0ff" strokeWidth="1.6" className="dash-flow" markerEnd="url(#arr-cy)" />
      <text x="245" y="225" fill="#00f0ff" fontSize="11" fontFamily="Geist Mono, monospace">«uses»</text>

      {/* Adapter → Target implements */}
      <line x1="550" y1="290" x2="550" y2="166" stroke="#fde047" strokeWidth="2" className="dash-flow" markerEnd="url(#impl-tri)" />
      <text x="560" y="230" fill="#fde047" fontSize="11" fontFamily="Geist Mono, monospace">«implements»</text>

      {/* Adapter → Adaptee wraps (composition) */}
      <CompositionEdge x1={700} y1={355} x2={820} y2={355} label="«wraps»" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 3 — EXAMPLE UML (PAYMENT)
   ───────────────────────────────────────────────────────────── */

const CODE_SAMPLE = `class QPayAdapter implements
  IPaymentGateway {

  constructor(
    private qpay: QPayService
  ) {}

  async processPayment(
    amount: number,
    currency: string
  ): Promise<Receipt> {
    const inv = await this.qpay
      .createInvoice(amount, currency);
    const status = await this.qpay
      .checkStatus(inv.id);
    return mapToReceipt(status);
  }
}`;

function StageExampleDiagram() {
  return (
    <div className="h-full grid grid-cols-12 gap-6">
      <section className="col-span-8 flex flex-col min-h-0">
        <div className="mb-2">
          <div className="font-display text-[10px] tracking-[0.4em] text-muted">
            &gt; EXAMPLE_UML // ТӨЛБӨРИЙН СИСТЕМ
          </div>
          <h1 className="font-display font-black text-5xl neon-text-pink glitch mt-1" data-text="ЖИШЭЭ">
            ЖИШЭЭ
          </h1>
          <p className="font-mono text-xs text-muted mt-1">
            QPAY · SOCIALPAY → IPaymentGateway adapter
          </p>
        </div>
        <div className="cyber-card cyber-card-pink corner-frame corner-frame-pink flex-1 p-4 flex items-center justify-center min-h-0">
          <UmlPaymentDiagram />
        </div>
      </section>

      <aside className="col-span-4 flex flex-col gap-3 min-h-0">
        <div className="cyber-card corner-frame p-3">
          <div className="font-display text-[10px] tracking-[0.3em] neon-text-cyan mb-1.5">// CONTEXT</div>
          <p className="font-mono text-[12px] leading-6 text-foreground">
            Аппликешн нь нэгдсэн{" "}
            <span className="neon-text-yellow">IPaymentGateway</span>{" "}
            интерфейсээр дамжуулан хоёр өөр төлбөрийн системтэй ажиллах хэрэгтэй.
          </p>
          <p className="font-mono text-[11px] leading-5 text-muted mt-2">
            QPay болон SocialPay нь өөр өөр API-тай тул адаптер ашиглан нэгтгэнэ.
          </p>
        </div>

        <div className="cyber-card cyber-card-violet corner-frame p-0 overflow-hidden">
          <div className="px-3 py-2 border-b border-neon-violet/30 flex items-center justify-between">
            <span className="font-display text-[10px] tracking-[0.3em] neon-text-violet">
              // SOURCE.TS
            </span>
            <span className="font-mono text-[9px] text-muted">qpay-adapter.ts</span>
          </div>
          <pre className="font-mono text-[11px] leading-5 px-3 py-2 text-foreground overflow-auto max-h-64">
            <code>{CODE_SAMPLE}</code>
          </pre>
        </div>

        <div className="cyber-card cyber-card-yellow corner-frame corner-frame-yellow p-3">
          <div className="font-display text-[10px] tracking-[0.3em] neon-text-yellow mb-1.5">// АШИГ ТУС</div>
          <ul className="font-mono text-[11px] leading-[1.6] text-muted space-y-1">
            <li><span className="neon-text-cyan">▸</span> Систем солихоор Client-ийн код өөрчлөгдөхгүй</li>
            <li><span className="neon-text-pink">▸</span> Шинэ системийг зөвхөн адаптер бичиж нэмнэ</li>
            <li><span className="neon-text-yellow">▸</span> Тестлэхэд хялбар (mock-adapter ашиглана)</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

function UmlPaymentDiagram() {
  return (
    <svg viewBox="0 0 1200 600" className="w-full h-auto max-h-full">
      <SvgMarkers />

      {/* Client app top-left */}
      <g style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.4))" }}>
        <rect x="40" y="30" width="200" height="64" fill="rgba(2,3,10,0.86)" stroke="#00f0ff" strokeWidth="1.6" />
        <line x1="40" y1="40" x2="50" y2="30" stroke="#00f0ff" strokeWidth="2" />
        <line x1="240" y1="84" x2="230" y2="94" stroke="#00f0ff" strokeWidth="2" />
        <text x="140" y="58" textAnchor="middle" fill="#00f0ff" fontFamily="Orbitron, monospace" fontWeight="700" fontSize="13" letterSpacing="2.5">CLIENT_APP</text>
        <text x="140" y="78" textAnchor="middle" fill="#00f0ff" opacity="0.65" fontSize="10" fontFamily="Geist Mono, monospace">// аппликейшн</text>
      </g>

      <UmlBox x={440} y={20}  w={320} h={140} title="IPaymentGateway"   subtitle="<<interface>>" lines={["+ processPayment(", "    amount, currency", "  ): Receipt"]} color="yellow" />
      <UmlBox x={70}  y={230} w={320} h={150} title="QPayAdapter"       subtitle="АДАПТЕР"        lines={["- qpay: QPayService", "+ processPayment(...)"]}                color="violet" />
      <UmlBox x={810} y={230} w={320} h={150} title="SocialPayAdapter"  subtitle="АДАПТЕР"        lines={["- sp: SocialPayService", "+ processPayment(...)"]}            color="violet" />
      <UmlBox x={70}  y={440} w={320} h={150} title="QPayService"       subtitle="LEGACY API"     lines={["+ createInvoice(...)", "+ checkStatus(id)"]}                    color="pink" />
      <UmlBox x={810} y={440} w={320} h={150} title="SocialPayService"  subtitle="3rd PARTY API"  lines={["+ requestPayment(...)", "+ verifyTransaction(id)"]}             color="pink" />

      {/* Client → IPaymentGateway uses */}
      <line x1="240" y1="62" x2="440" y2="80" stroke="#00f0ff" strokeWidth="1.5" className="dash-flow" markerEnd="url(#arr-cy)" />
      <text x="265" y="55" fill="#00f0ff" fontSize="11" fontFamily="Geist Mono, monospace">«uses»</text>

      {/* QPayAdapter → IPaymentGateway implements */}
      <line x1="230" y1="230" x2="500" y2="166" stroke="#fde047" strokeWidth="1.8" className="dash-flow" markerEnd="url(#impl-tri)" />
      <text x="270" y="200" fill="#fde047" fontSize="11" fontFamily="Geist Mono, monospace">«implements»</text>

      {/* SocialPayAdapter → IPaymentGateway implements */}
      <line x1="970" y1="230" x2="700" y2="166" stroke="#fde047" strokeWidth="1.8" className="dash-flow" markerEnd="url(#impl-tri)" />
      <text x="848" y="200" fill="#fde047" fontSize="11" fontFamily="Geist Mono, monospace">«implements»</text>

      {/* QPayAdapter → QPayService composition */}
      <CompositionEdge x1={230} y1={384} x2={230} y2={440} vertical label="«wraps»" labelOffset={[14, 16]} />
      {/* SocialPayAdapter → SocialPayService composition */}
      <CompositionEdge x1={970} y1={384} x2={970} y2={440} vertical label="«wraps»" labelOffset={[14, 16]} />

      {/* annotation tag */}
      <g fontFamily="Geist Mono, monospace" fontSize="9" fill="#6c7a92">
        <text x="40" y="20">// 0xPAY-GATEWAY-EXAMPLE</text>
        <text x="980" y="595">// build_id: 0xQ-SP-A0</text>
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   STAGE 4 — REAL WORLD
   ───────────────────────────────────────────────────────────── */

const EXAMPLES = [
  { id: "RW_001", color: "cyan",   icon: "plug",     title: "ЦАХИЛГААНЫ АДАПТЕР",   en: "POWER ADAPTER",        body: "220V EU залгуурыг 110V US розетткэнд нийцүүлдэг физик \"орчуулагч\" төхөөрөмж.",       from: "EU PLUG",  to: "US OUTLET" },
  { id: "RW_002", color: "pink",   icon: "sim",      title: "SIM КАРТ ХУВИРГАГЧ",   en: "SIM CARD ADAPTER",     body: "Nano-SIM-г Micro эсвэл Standard хэлбэрт оруулж хуучин гар утсанд тааруулна.",       from: "NANO-SIM", to: "STD-SIM" },
  { id: "RW_003", color: "yellow", icon: "cable",    title: "USB-C → HDMI",          en: "DISPLAY ADAPTER",       body: "Шинэ компьютерын USB-C порт-г хуучин телевизийн HDMI оролт руу адаптерладаг кабель.", from: "USB-C",    to: "HDMI" },
  { id: "RW_004", color: "violet", icon: "speech",   title: "ХЭЛНИЙ ОРЧУУЛАГЧ",      en: "LANGUAGE INTERPRETER",  body: "Англиар ярьдаг хүн ба монгол сонсогчийн хооронд зуучилдаг \"хүний адаптер\".",      from: "EN",       to: "MN" },
  { id: "RW_005", color: "green",  icon: "currency", title: "ВАЛЮТ ХӨРВҮҮЛЭГЧ",      en: "CURRENCY CONVERTER",    body: "USD-аар үнэ илэрхийлсэн API-аас MNT хэрэглэгч рүү дамжуулдаг ханш-адаптер.",        from: "USD",      to: "MNT" },
  { id: "RW_006", color: "cyan",   icon: "code",     title: "BANKING SDK ОБЁРТ",     en: "BANK API WRAPPER",      body: "Khan / TDB / Голомт банкны өөр API-уудыг нэгдсэн IBankGateway руу нийцүүлсэн wrapper.", from: "BANK_API", to: "IBankGateway" },
] as const;

function StageRealWorld() {
  return (
    <div className="h-full flex flex-col gap-3 min-h-0">
      <header>
        <div className="font-display text-[10px] tracking-[0.4em] text-muted">
          &gt; REAL_WORLD // АМЬДРАЛ ДЭЭРХ
        </div>
        <h1 className="font-display font-black text-5xl neon-text-yellow glitch mt-1" data-text="ЖИШЭЭ">
          ЖИШЭЭ
        </h1>
        <p className="font-mono text-xs text-muted mt-1">
          REAL_WORLD_INSTANCES // 0x06 ENTRIES // ADAPTER PATTERN IN THE WILD
        </p>
      </header>

      <div className="flex-1 grid grid-cols-3 grid-rows-2 gap-4 min-h-0">
        {EXAMPLES.map((e, i) => (
          <ExampleCard key={e.id} ex={e} index={i} />
        ))}
      </div>
    </div>
  );
}

function ExampleCard({
  ex, index,
}: { ex: (typeof EXAMPLES)[number]; index: number }) {
  const c = COLOR_MAP[ex.color];
  return (
    <article
      className={`cyber-card ${c.card} corner-frame ${c.frame} p-4 flex flex-col gap-2.5 slide-in min-h-0`}
      style={{ animationDelay: `${index * 0.08 + 0.05}s` }}
    >
      <div className="flex items-start justify-between">
        <span className={`font-display text-[10px] tracking-[0.3em] ${c.text}`}>{ex.id}</span>
        <span className="font-mono text-[9px] text-muted">
          {String(index + 1).padStart(2, "0")}/06
        </span>
      </div>

      <div className={`${c.text}`} style={{ filter: `drop-shadow(0 0 8px ${c.hex})` }}>
        <ExampleIcon name={ex.icon} />
      </div>

      <div>
        <h3 className={`font-display text-[15px] tracking-[0.12em] mb-0.5 ${c.text}`}>
          {ex.title}
        </h3>
        <div className="font-mono text-[10px] tracking-[0.2em] text-muted">{ex.en}</div>
      </div>

      <p className="font-mono text-[11px] leading-[1.55] text-foreground/85 flex-1">
        {ex.body}
      </p>

      <div
        className="flex items-center gap-2 pt-2 mt-auto border-t border-foreground/10 font-mono text-[10px] tracking-[0.15em]"
        style={{ color: c.hex }}
      >
        <span className="px-1.5 py-0.5 border border-current">{ex.from}</span>
        <span>──▶</span>
        <span className="px-1.5 py-0.5 border border-current">{ex.to}</span>
      </div>
    </article>
  );
}

function ExampleIcon({ name }: { name: string }) {
  const props = {
    width: 38,
    height: 38,
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "plug":
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path d="M9 8v4a3 3 0 0 0 6 0V8" />
          <line x1="9"  y1="2" x2="9"  y2="8" />
          <line x1="15" y1="2" x2="15" y2="8" />
          <line x1="12" y1="15" x2="12" y2="22" />
          <path d="M6 22h12" />
        </svg>
      );
    case "sim":
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path d="M5 3 h9 l5 5 v12 a1 1 0 0 1 -1 1 h-13 a1 1 0 0 1 -1 -1 v-16 a1 1 0 0 1 1 -1z" />
          <line x1="9"  y1="14" x2="15" y2="14" />
          <line x1="12" y1="11" x2="12" y2="17" />
          <line x1="9"  y1="20" x2="15" y2="20" />
        </svg>
      );
    case "cable":
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <rect x="2"  y="9" width="6" height="6" rx="1" />
          <rect x="16" y="9" width="6" height="6" rx="1" />
          <path d="M8 12 h8" />
          <line x1="4"  y1="9" x2="4"  y2="6" />
          <line x1="6"  y1="9" x2="6"  y2="6" />
          <line x1="18" y1="15" x2="18" y2="18" />
          <line x1="20" y1="15" x2="20" y2="18" />
        </svg>
      );
    case "speech":
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <path d="M3 5 h10 a2 2 0 0 1 2 2 v6 a2 2 0 0 1 -2 2 h-3 l-3 3 v-3 h-4 a2 2 0 0 1 -2 -2 v-6 a2 2 0 0 1 2 -2z" />
          <path d="M11 11 h6 a2 2 0 0 1 2 2 v4 a2 2 0 0 1 -2 2 h-2 l-2 2 v-2" />
        </svg>
      );
    case "currency":
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M16 8 h-5 a2.5 2.5 0 0 0 0 5 h2 a2.5 2.5 0 0 1 0 5 h-5" />
          <line x1="12" y1="6"  x2="12" y2="8" />
          <line x1="12" y1="18" x2="12" y2="20" />
        </svg>
      );
    case "code":
      return (
        <svg viewBox="0 0 24 24" {...props}>
          <polyline points="8 6 2 12 8 18" />
          <polyline points="16 6 22 12 16 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    default:
      return null;
  }
}

/* ─────────────────────────────────────────────────────────────
   SVG SHARED COMPONENTS
   ───────────────────────────────────────────────────────────── */

function SvgMarkers() {
  return (
    <defs>
      <marker id="impl-tri" markerWidth="14" markerHeight="14" refX="13" refY="7" orient="auto">
        <polygon points="0,0 14,7 0,14" fill="rgba(2,3,10,1)" stroke="#fde047" strokeWidth="1.5" />
      </marker>
      <marker id="arr-cy" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
        <polygon points="0,0 12,6 0,12" fill="#00f0ff" />
      </marker>
      <marker id="arr-pk" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
        <polygon points="0,0 12,6 0,12" fill="#ff2bd1" />
      </marker>
      <marker id="arr-vt" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
        <polygon points="0,0 12,6 0,12" fill="#b14bff" />
      </marker>
    </defs>
  );
}

const COLOR_MAP: Record<string, { hex: string; text: string; card: string; frame: string }> = {
  cyan:   { hex: "#00f0ff", text: "neon-text-cyan",   card: "",                  frame: "" },
  pink:   { hex: "#ff2bd1", text: "neon-text-pink",   card: "cyber-card-pink",   frame: "corner-frame-pink" },
  yellow: { hex: "#fde047", text: "neon-text-yellow", card: "cyber-card-yellow", frame: "corner-frame-yellow" },
  violet: { hex: "#b14bff", text: "neon-text-violet", card: "cyber-card-violet", frame: "" },
  green:  { hex: "#5cffb1", text: "neon-text-green",  card: "",                  frame: "" },
};

const SVG_BOX_COLORS = {
  cyan:   { stroke: "#00f0ff", glow: "rgba(0,240,255,0.4)" },
  pink:   { stroke: "#ff2bd1", glow: "rgba(255,43,209,0.4)" },
  yellow: { stroke: "#fde047", glow: "rgba(253,224,71,0.4)" },
  violet: { stroke: "#b14bff", glow: "rgba(177,75,255,0.5)" },
} as const;

function UmlBox({
  x, y, w, h, title, subtitle, lines, color,
}: {
  x: number; y: number; w: number; h: number;
  title: string; subtitle?: string; lines: string[];
  color: keyof typeof SVG_BOX_COLORS;
}) {
  const c = SVG_BOX_COLORS[color];
  const cut = 12;
  const points = [
    `${x + cut},${y}`,
    `${x + w},${y}`,
    `${x + w},${y + h - cut}`,
    `${x + w - cut},${y + h}`,
    `${x},${y + h}`,
    `${x},${y + cut}`,
  ].join(" ");

  const titleY = y + 30;
  const subY   = subtitle ? y + 50 : null;
  const sepY   = (subY ?? titleY) + 14;
  const lineStartY = sepY + 22;

  return (
    <g style={{ filter: `drop-shadow(0 0 6px ${c.glow})` }}>
      <polygon points={points} fill="rgba(2,3,10,0.88)" stroke={c.stroke} strokeWidth={1.6} />
      {/* corner accents */}
      <line x1={x}             y1={y + cut}     x2={x + cut}     y2={y}             stroke={c.stroke} strokeWidth={2.4} />
      <line x1={x + w - cut}   y1={y + h}       x2={x + w}       y2={y + h - cut}   stroke={c.stroke} strokeWidth={2.4} />

      <text x={x + w / 2} y={titleY} textAnchor="middle" fill={c.stroke}
            fontFamily="Orbitron, monospace" fontSize="16" fontWeight="700" letterSpacing="3">
        {title}
      </text>
      {subtitle && (
        <text x={x + w / 2} y={subY!} textAnchor="middle" fill={c.stroke} opacity="0.7"
              fontSize="10" fontFamily="Geist Mono, monospace" letterSpacing="2">
          {subtitle}
        </text>
      )}

      <line x1={x + 14} y1={sepY} x2={x + w - 14} y2={sepY} stroke={c.stroke} strokeOpacity={0.4} strokeWidth={1} />
      {lines.map((line, i) => (
        <text key={i} x={x + 18} y={lineStartY + i * 20} fill="#d8f3ff" fontSize="12" fontFamily="Geist Mono, monospace">
          {line}
        </text>
      ))}
    </g>
  );
}

function CompositionEdge({
  x1, y1, x2, y2, vertical = false, label, labelOffset = [10, -8],
}: {
  x1: number; y1: number; x2: number; y2: number;
  vertical?: boolean; label: string; labelOffset?: [number, number];
}) {
  // diamond at start (x1,y1), arrow at end (x2,y2)
  const d = 9;
  const diamond = vertical
    ? `${x1 - d},${y1 + d} ${x1},${y1 + 2 * d} ${x1 + d},${y1 + d} ${x1},${y1}`
    : `${x1},${y1 - d} ${x1 + d},${y1} ${x1},${y1 + d} ${x1 - d},${y1}`;
  const lineStart = vertical
    ? { x: x1, y: y1 + 2 * d }
    : { x: x1 + d, y: y1 };
  return (
    <g>
      <polygon points={diamond} fill="#b14bff" stroke="#b14bff" strokeWidth="1" />
      <line
        x1={lineStart.x}
        y1={lineStart.y}
        x2={x2}
        y2={y2}
        stroke="#b14bff"
        strokeWidth="2"
        markerEnd="url(#arr-vt)"
      />
      <text
        x={(lineStart.x + x2) / 2 + labelOffset[0]}
        y={(lineStart.y + y2) / 2 + labelOffset[1]}
        fill="#b14bff"
        fontSize="11"
        fontFamily="Geist Mono, monospace"
      >
        {label}
      </text>
    </g>
  );
}
