import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import productCreatine from "@/assets/product-creatine.jpg";
import productAshwagandha from "@/assets/product-ashwagandha.jpg";
import productSpirulina from "@/assets/product-spirulina.jpg";

const products = [
  {
    name: "Kreatin Gummies",
    tagline: "Tägliche Kraft. Klare Fokussierung.",
    price: "44 €",
    image: productCreatine,
  },
  {
    name: "Ashwagandha",
    tagline: "Stress runter. Ruhe rauf.",
    price: "38 €",
    image: productAshwagandha,
  },
  {
    name: "Spirulina",
    tagline: "Reines Grün. Voller Nährstoffe.",
    price: "36 €",
    image: productSpirulina,
  },
];

const benefits = [
  {
    title: "Klinisch dosiert",
    desc: "Wirkstoffmengen, die wirklich etwas bewirken — keine Marketing-Prisen.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-6 w-6">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Drittpartei geprüft",
    desc: "Jede Charge unabhängig auf Reinheit und Potenz getestet.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-6 w-6">
        <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Ohne Füllstoffe",
    desc: "Keine Farbstoffe, keine künstlichen Aromen, keine Kompromisse.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-6 w-6">
        <path d="M4 7h16M6 7v12a2 2 0 002 2h8a2 2 0 002-2V7" />
        <path d="M9 4h6v3H9z" />
      </svg>
    ),
  },
  {
    title: "In der EU produziert",
    desc: "Hergestellt in zertifizierten Anlagen mit lückenloser Rückverfolgbarkeit.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" className="h-6 w-6">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
      </svg>
    ),
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#" className="font-display text-xl tracking-[0.3em] text-foreground">
            OBSIDIAN
          </a>
          <nav className="hidden items-center gap-10 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex">
            <a href="#products" className="transition-colors hover:text-foreground">Produkte</a>
            <a href="#science" className="transition-colors hover:text-foreground">Wissenschaft</a>
            <a href="#journal" className="transition-colors hover:text-foreground">Journal</a>
            <a href="#kontakt" className="transition-colors hover:text-foreground">Kontakt</a>
          </nav>
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <button className="hidden transition-colors hover:text-foreground sm:block">Konto</button>
            <button className="transition-colors hover:text-foreground">Warenkorb (0)</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-24 md:grid-cols-12 md:py-36">
          <div className="md:col-span-7">
            <p className="mb-8 text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Edition 01 — Grundlagen
            </p>
            <h1 className="font-display text-5xl font-light leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl">
              Leistung,<br />
              <span className="italic text-accent">neu definiert.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Drei essenzielle Supplements. Klinisch dosiert, kompromisslos formuliert.
              Für alle, die ihre besten Stunden nicht dem Zufall überlassen.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="rounded-none bg-foreground px-8 text-xs uppercase tracking-[0.25em] text-background hover:bg-foreground/90"
              >
                Kollektion ansehen
              </Button>
              <a
                href="#science"
                className="text-xs uppercase tracking-[0.25em] text-muted-foreground underline-offset-8 transition-colors hover:text-foreground hover:underline"
              >
                Unsere Wissenschaft →
              </a>
            </div>
          </div>
          <div className="relative md:col-span-5">
            <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
              <img
                src={productCreatine}
                alt="OBSIDIAN Kreatin Gummies"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden border border-border bg-background px-4 py-3 md:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">N° 001</p>
              <p className="mt-1 text-sm text-foreground">Kreatin Gummies</p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-border/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="bg-background p-8 md:p-10">
              <div className="text-accent">{b.icon}</div>
              <h3 className="mt-6 font-display text-lg font-light text-foreground">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="mb-16 flex items-end justify-between">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">Die Kollektion</p>
              <h2 className="font-display text-4xl font-light tracking-tight text-foreground md:text-5xl">
                Drei Produkte. <span className="italic text-accent">Null Kompromisse.</span>
              </h2>
            </div>
            <a href="#" className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground md:block">
              Alle ansehen →
            </a>
          </div>

          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            {products.map((p, i) => (
              <article key={p.name} className="group relative bg-background p-8 transition-colors hover:bg-surface">
                <div className="aspect-square w-full overflow-hidden bg-surface">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-8 flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      N° {String(i + 1).padStart(3, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-light text-foreground">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                  </div>
                  <p className="font-mono text-sm text-foreground">{p.price}</p>
                </div>
                <button className="mt-6 w-full border border-border py-3 text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background">
                  In den Warenkorb
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIENCES */}
      <section id="fuer-wen" className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="mb-16 max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">Für wen</p>
            <h2 className="font-display text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Drei Welten. <span className="italic text-accent">Ein Stack.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Egal ob Konferenzraum, Trainingshalle oder Studio — die Grundlagen sind die gleichen.
              Hier ist, warum sie für dich zählen.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            {/* Berufstätige */}
            <div className="bg-background p-8 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">01 / Profis</p>
              <h3 className="mt-6 font-display text-2xl font-light text-foreground">
                Für Berufstätige
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Lange Tage, hohe Erwartungen, kein Raum für Nebel im Kopf.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Mentale Klarheit</span> für komplexe Entscheidungen unter Druck.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Stress-Resilienz</span> nach 10-Stunden-Tagen ohne Burnout-Spirale.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Stabile Energie</span> ohne den Kaffee-Crash am Nachmittag.</span>
                </li>
              </ul>
              <p className="mt-8 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Empfohlen: Kreatin · Ashwagandha
              </p>
            </div>

            {/* Athleten */}
            <div className="bg-background p-8 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">02 / Athleten</p>
              <h3 className="mt-6 font-display text-2xl font-light text-foreground">
                Für Athleten
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Wenn jede Wiederholung, jede Erholung, jeder Wettkampftag zählt.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Mehr Kraftleistung</span> durch klinisch dosiertes Kreatin-Monohydrat.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Schnellere Regeneration</span> zwischen Sessions und Wettkämpfen.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Cortisol im Griff</span> — weniger Übertraining, mehr Adaption.</span>
                </li>
              </ul>
              <p className="mt-8 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Empfohlen: Kreatin · Spirulina
              </p>
            </div>

            {/* Fitness Enthusiasten */}
            <div className="bg-background p-8 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">03 / Enthusiasten</p>
              <h3 className="mt-6 font-display text-2xl font-light text-foreground">
                Für Fitness-Enthusiasten
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Du trainierst nicht für Medaillen — du trainierst, um besser zu leben.
              </p>
              <ul className="mt-8 space-y-4 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Sichtbare Fortschritte</span> im Studio durch konsistente Versorgung.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Mehr Mikronährstoffe</span> für die, die nicht jeden Tag perfekt essen.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-[10px] text-muted-foreground">↳</span>
                  <span><span className="text-foreground">Besserer Schlaf</span> — die Basis jeder echten Transformation.</span>
                </li>
              </ul>
              <p className="mt-8 border-t border-border pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Empfohlen: Spirulina · Ashwagandha
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL STRIP */}
      <section className="border-b border-border/60 bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
          <p className="mb-8 text-xs uppercase tracking-[0.35em] text-muted-foreground">Stimmen</p>
          <blockquote className="font-display text-2xl font-light leading-snug tracking-tight text-foreground md:text-4xl">
            „Der erste Stack, den ich tatsächlich jeden Tag nehme.
            <span className="italic text-accent"> Klar, sauber, ehrlich</span> —
            so wie alles sein sollte."
          </blockquote>
          <div className="mt-10 flex items-center justify-center gap-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span>Lena M.</span>
            <span className="h-px w-8 bg-border" />
            <span>Berlin</span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="kontakt" className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-display text-3xl font-light tracking-tight text-foreground md:text-4xl">
                Bleib im Loop.
              </p>
              <p className="mt-4 max-w-md text-sm text-muted-foreground">
                Neue Drops, Protokolle und gelegentliche Notizen. Kein Spam.
              </p>
              <form className="mt-8 flex max-w-md items-center gap-0 border-b border-border focus-within:border-foreground">
                <Input
                  type="email"
                  placeholder="deine@email.de"
                  className="rounded-none border-0 bg-transparent px-0 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <button
                  type="submit"
                  className="shrink-0 px-2 text-xs uppercase tracking-[0.25em] text-foreground hover:text-accent"
                >
                  Abonnieren →
                </button>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-foreground">Shop</p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground">Kreatin</a></li>
                  <li><a href="#" className="hover:text-foreground">Ashwagandha</a></li>
                  <li><a href="#" className="hover:text-foreground">Spirulina</a></li>
                  <li><a href="#" className="hover:text-foreground">Komplettes Set</a></li>
                </ul>
              </div>
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-foreground">Marke</p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground">Über uns</a></li>
                  <li><a href="#" className="hover:text-foreground">Wissenschaft</a></li>
                  <li><a href="#" className="hover:text-foreground">Journal</a></li>
                  <li><a href="#" className="hover:text-foreground">Presse</a></li>
                </ul>
              </div>
              <div>
                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-foreground">Hilfe</p>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground">Versand</a></li>
                  <li><a href="#" className="hover:text-foreground">Rückgabe</a></li>
                  <li><a href="#" className="hover:text-foreground">FAQ</a></li>
                  <li><a href="#" className="hover:text-foreground">Kontakt</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex-row md:items-center">
            <p>© 2025 OBSIDIAN — Alle Rechte vorbehalten.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground">Impressum</a>
              <a href="#" className="hover:text-foreground">Datenschutz</a>
              <a href="#" className="hover:text-foreground">AGB</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
