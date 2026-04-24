import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sarah Abbas — VLSI Engineer & Bioelectronics Researcher | PhD 2026" },
      {
        name: "description",
        content:
          "Bridging industry and academia in semiconductors. 2nm physical-design engineer and published SPR-PCF biosensor researcher seeking PhD positions across GCC & MENA.",
      },
      { name: "keywords", content: "VLSI, Physical Design, 2nm, Analog IC, Biosensor, PhD, GCC, MENA, KAUST, Khalifa University, MBZUAI" },
      { property: "og:title", content: "Sarah Abbas — VLSI · Bioelectronics · PhD 2026" },
      { property: "og:description", content: "From 2nm silicon to plasmonic biosensors — a researcher engineered for the GCC's chip future." },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ───────── Top bar ───────── */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 pt-8 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground serif text-lg font-semibold">
            س
          </div>
          <div className="leading-tight">
            <p className="serif text-base font-semibold">Sarah Abbas</p>
            <p className="label">EEE · VLSI · Bioelectronics</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          <a href="#research" className="text-muted-foreground transition hover:text-foreground">Research</a>
          <a href="#industry" className="text-muted-foreground transition hover:text-foreground">Industry</a>
          <a href="#contact" className="text-muted-foreground transition hover:text-foreground">Contact</a>
          <a
            href="/Sarah_Abbas_CV.pdf"
            className="rounded-full bg-primary px-4 py-2 text-primary-foreground transition hover:bg-accent"
          >
            Download CV
          </a>
        </nav>
      </header>

      {/* ───────── HERO — 1-second hook ───────── */}
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-14 sm:px-10 sm:pt-20">
        <div className="rise flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="label text-primary">Open to PhD · Fall 2026 · GCC & MENA</span>
        </div>

        <h1 className="rise rise-d1 mt-6 max-w-5xl serif text-[2.6rem] font-light leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Bridging <em className="italic text-primary">industry</em> & <em className="italic text-primary">academia</em>
          <br />
          in <span className="font-semibold">semiconductor</span> design.
        </h1>

        <p className="rise rise-d2 mt-7 max-w-2xl text-lg text-muted-foreground">
          Physical-design engineer shipping <span className="text-foreground font-medium">2&nbsp;nm silicon at 8&nbsp;GHz</span>.
          Published researcher in <span className="text-foreground font-medium">plasmonic biosensors</span>.
          Building the next generation of bioelectronic ICs for the GCC.
        </p>

        <div className="rise rise-d3 mt-8 flex flex-wrap items-center gap-3 text-sm">
          <a href="#research" className="rounded-full bg-foreground px-5 py-2.5 text-background transition hover:bg-primary">
            See research →
          </a>
          <a href="#contact" className="rounded-full border border-foreground/20 px-5 py-2.5 transition hover:border-primary hover:text-primary">
            Request academic packet
          </a>
          <span className="label ml-2">GRE 308 · IELTS 8.0 · CGPA 3.7</span>
        </div>
      </section>

      {/* ───────── BENTO GRID ───────── */}
      <section className="mx-auto max-w-7xl px-6 pb-16 sm:px-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[minmax(140px,auto)]">

          {/* Identity / Status — large dark anchor (top-left, F-pattern entry) */}
          <div className="bento bento-dark rise md:col-span-3 md:row-span-2 flex flex-col justify-between overflow-hidden relative">
            <div className="absolute inset-0 arabesque-grid opacity-20 pointer-events-none" />
            <div className="relative">
              <span className="label">Research focus</span>
              <p className="serif mt-4 text-3xl font-light leading-tight md:text-[2.1rem]">
                Analog & mixed-signal IC design for <em className="italic">biosensing</em> and <em className="italic">bioelectronics</em>.
              </p>
            </div>
            <div className="relative mt-6 flex flex-wrap gap-2">
              {["Parasitic-aware IC", "Noise-resilient ASIC", "Mixed-signal layout", "Advanced nodes"].map(t => (
                <span key={t} className="mono rounded-full border border-white/20 px-3 py-1 text-[0.7rem] uppercase tracking-wider">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Headline metric — 2nm */}
          <div className="bento rise rise-d1 md:col-span-3 md:row-span-1 flex items-center justify-between gap-6">
            <div>
              <span className="label">Process node shipped</span>
              <p className="serif text-6xl font-semibold leading-none md:text-7xl">
                2<span className="text-primary">nm</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">High-speed 8&nbsp;GHz clock · custom routing · &lt;250&nbsp;ps timing arc</p>
            </div>
            <div className="hidden md:block">
              <svg viewBox="0 0 80 80" className="h-20 w-20 text-primary/70">
                <defs>
                  <pattern id="g" width="8" height="8" patternUnits="userSpaceOnUse">
                    <path d="M0 8L8 0M-2 2L2 -2M6 10L10 6" stroke="currentColor" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="80" height="80" fill="url(#g)" />
                <circle cx="40" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="40" cy="40" r="6" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Publication — authority cue */}
          <div id="research" className="bento rise rise-d2 md:col-span-3 md:row-span-1">
            <span className="label">Peer-reviewed · Plasmonics 2023</span>
            <p className="serif mt-3 text-xl leading-snug">
              “Dual Peak Double Resonance Sensing Using a Dual Plasmonic Material PCF-SPR Sensor.”
            </p>
            <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="mono">DOI · 10.1007/s11468-023-01829-6</span>
              <span>·</span>
              <span>Co-author</span>
            </div>
          </div>

          {/* Education */}
          <div className="bento rise rise-d2 md:col-span-2">
            <span className="label">Education</span>
            <p className="serif mt-2 text-lg font-medium leading-snug">B.Sc. EEE</p>
            <p className="text-sm text-muted-foreground">Islamic University of Technology (IUT)</p>
            <div className="mt-4 flex items-baseline gap-3">
              <p className="serif text-3xl font-semibold">3.7</p>
              <span className="mono text-xs text-muted-foreground">/4.0 · last 2 sem 3.9+</span>
            </div>
          </div>

          {/* Test scores — trust anchors */}
          <div className="bento rise rise-d3 md:col-span-2 grid grid-cols-2 gap-3">
            <div>
              <span className="label">GRE</span>
              <p className="serif text-4xl font-semibold mt-1">308</p>
            </div>
            <div>
              <span className="label">IELTS</span>
              <p className="serif text-4xl font-semibold mt-1 text-primary">8.0</p>
            </div>
            <p className="col-span-2 text-xs text-muted-foreground border-t border-border pt-3">
              Application-ready for KAUST · Khalifa · MBZUAI · QU · KFUPM
            </p>
          </div>

          {/* Manuscript under review */}
          <div className="bento rise rise-d3 md:col-span-2">
            <span className="label">Under review · Results in Physics</span>
            <p className="serif mt-3 text-base leading-snug">
              Canyon Depth Sensitivity (CDS): a novel interrogation technique for SPR-based PCF sensors.
            </p>
            <p className="mono mt-3 text-[0.65rem] uppercase tracking-wider text-muted-foreground">2nd manuscript · co-author</p>
          </div>

          {/* Industry — dark wide */}
          <div id="industry" className="bento bento-dark rise rise-d4 md:col-span-4 md:row-span-2 flex flex-col justify-between">
            <div>
              <span className="label">Industry · Ulkasemi Pvt Ltd · Jan 2026 – present</span>
              <p className="serif mt-3 text-3xl font-light leading-tight">
                Engineer · IC Physical Implementation Engineering
              </p>
              <p className="mt-3 text-sm text-white/70">
                Two years of block-level PnR & signoff across 180&nbsp;nm → 2&nbsp;nm.
                Owned PG planning, IR-drop optimization, custom routing for high-frequency nets,
                physical (DRC/LVS/Antenna) and logical (LEC) signoff.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ["180nm", "Full PnR flow established"],
                ["90nm", "Metal-ECO + scan chain"],
                ["90nm", "Boundary timing signoff"],
                ["2nm", "8 GHz custom clock"],
              ].map(([node, work], i) => (
                <div key={i} className="rounded-lg border border-white/15 p-3">
                  <p className="serif text-xl font-semibold">{node}</p>
                  <p className="mono mt-1 text-[0.62rem] uppercase tracking-wider text-white/60">{work}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="bento rise rise-d4 md:col-span-2">
            <span className="label">EDA & simulation</span>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                "Cadence Innovus", "Synopsys ICC2", "PrimeTime", "Calibre",
                "COMSOL", "CST", "Ansoft", "PSpice",
              ].map(t => (
                <span key={t} className="rounded-md bg-secondary px-2 py-1 text-xs">{t}</span>
              ))}
            </div>
            <div className="mt-4 border-t border-border pt-3">
              <span className="label">Languages</span>
              <p className="mono mt-2 text-xs">Python · MATLAB · C · TCL · Assembly</p>
            </div>
          </div>

          {/* Recognition */}
          <div className="bento rise rise-d5 md:col-span-2">
            <span className="label">Recognition</span>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex gap-2"><span className="text-primary">◆</span> COMPASS Case Challenge — 2nd Runner-up</li>
              <li className="flex gap-2"><span className="text-primary">◆</span> Women in Tech Bangladesh — Top 16</li>
              <li className="flex gap-2"><span className="text-primary">◆</span> Shoktikonna Solv-a-thon (World Bank)</li>
            </ul>
          </div>

          {/* Thesis */}
          <div className="bento rise rise-d5 md:col-span-4">
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <span className="label">Undergraduate thesis</span>
                <p className="serif mt-2 text-xl font-medium leading-snug">
                  Enhancing wavelength sensing range of SPR-PCF using dual peak double resonance — an LSPR-based approach.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Plasmonic crystal fiber sensor in COMSOL v5.6. Achieved DPSS 11,720 nm/RIU,
                  wavelength sensitivity 11,480 nm/RIU, resolution 8.71×10⁻⁶, RI range 1.30–1.40.
                </p>
              </div>
              <div className="hidden shrink-0 sm:block">
                <div className="grid grid-cols-3 gap-2">
                  {[["11.7k", "DPSS nm/RIU"], ["11.5k", "λ-sens"], ["8.71e-6", "Resolution"]].map(([v, l]) => (
                    <div key={l} className="rounded-md border border-border bg-secondary/40 px-3 py-2 text-center">
                      <p className="serif text-base font-semibold">{v}</p>
                      <p className="mono text-[0.55rem] uppercase tracking-wider text-muted-foreground">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ───────── CONTACT — final CTA ───────── */}
      <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 sm:px-10">
        <div className="bento bento-dark rise relative overflow-hidden">
          <div className="absolute inset-0 arabesque-grid opacity-15 pointer-events-none" />
          <div className="relative grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
            <div>
              <span className="label">Currently</span>
              <p className="serif mt-3 text-3xl font-light leading-tight md:text-4xl">
                Seeking funded PhD positions —
                <span className="block italic text-white/80">Fall 2026 cohort, GCC & MENA institutions.</span>
              </p>
              <p className="mt-4 max-w-lg text-sm text-white/70">
                Open to research collaborations in analog/mixed-signal IC design, bioelectronics,
                and SPR-based sensing. Available for interviews on short notice.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <a href="mailto:sarahabbas@iut-dhaka.edu" className="flex items-center justify-between border-b border-white/15 pb-2 transition hover:text-brass">
                <span className="label text-white/60">Email</span>
                <span className="mono">sarahabbas@iut-dhaka.edu</span>
              </a>
              <a href="https://www.linkedin.com/in/sarah-abbas-ashna/" target="_blank" rel="noreferrer" className="flex items-center justify-between border-b border-white/15 pb-2 transition hover:text-brass">
                <span className="label text-white/60">LinkedIn</span>
                <span className="mono">/in/sarah-abbas-ashna</span>
              </a>
              <div className="flex items-center justify-between border-b border-white/15 pb-2">
                <span className="label text-white/60">Phone</span>
                <span className="mono">+880 1631 912220</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="label text-white/60">Based in</span>
                <span className="mono">Dhaka, Bangladesh</span>
              </div>
              <a href="/Sarah_Abbas_CV.pdf" className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-background px-5 py-3 text-foreground transition hover:bg-brass hover:text-background">
                Download ATS-optimized CV →
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:px-10">
          <span className="mono">© {new Date().getFullYear()} Sarah Abbas · Crafted for the GCC academic track</span>
          <span className="mono">VLSI · Bioelectronics · PhD 2026</span>
        </div>
      </footer>
    </main>
  );
}
