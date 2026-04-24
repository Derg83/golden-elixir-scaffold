import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import productCreatine from "@/assets/product-creatine.jpg";
import productAshwagandha from "@/assets/product-ashwagandha.jpg";
import productSpirulina from "@/assets/product-spirulina.jpg";
import audienceProfessional from "@/assets/audience-professional.jpg";
import audienceAthlete from "@/assets/audience-athlete.jpg";
import audienceEnthusiast from "@/assets/audience-enthusiast.jpg";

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

const audiences = [
  {
    id: "profis",
    kicker: "Profis",
    title: "Für Berufstätige",
    intro:
      "Lange Tage, hohe Erwartungen, kein Raum für Nebel im Kopf. Klarheit ist kein Luxus, sondern Werkzeug.",
    image: audienceProfessional,
    alt: "Professional am Schreibtisch im Büro",
    recommended: "Kreatin · Ashwagandha",
    faqs: [
      {
        q: "Hilft mir das wirklich gegen den Nachmittagscrash?",
        a: "Ja. Kreatin unterstützt die ATP-Versorgung im Gehirn, was sich besonders bei mentaler Müdigkeit bemerkbar macht. In Kombination mit Ashwagandha bleibt das Cortisollevel stabiler — du hast weniger Energietäler.",
      },
      {
        q: "Macht Ashwagandha mich nicht müde im Meeting?",
        a: "Nein. Ashwagandha ist ein Adaptogen, kein Sedativum. Es senkt überhöhten Stress, ohne dich auszuknocken. Viele berichten von ruhigerem Fokus statt Schläfrigkeit.",
      },
      {
        q: "Wann sollte ich es nehmen?",
        a: "Kreatin morgens mit dem ersten Glas Wasser. Ashwagandha am Abend, etwa eine Stunde vor dem Schlaf — das verbessert auch die Schlafqualität.",
      },
    ],
  },
  {
    id: "athleten",
    kicker: "Athleten",
    title: "Für Athleten",
    intro:
      "Wenn jede Wiederholung, jede Erholung, jeder Wettkampftag zählt. Hier sind Grundlagen kein Beiwerk, sondern Pflicht.",
    image: audienceAthlete,
    alt: "Athlet beim Laufen mit Sportbrille",
    recommended: "Kreatin · Spirulina",
    faqs: [
      {
        q: "Bringt Kreatin auch für Ausdauersportler etwas?",
        a: "Definitiv. Studien zeigen Vorteile bei Sprintphasen, Bergaufintervallen und der Erholung zwischen Einheiten. Selbst Marathonläufer profitieren von der besseren Glykogenspeicherung.",
      },
      {
        q: "Warum Spirulina statt klassischem Multivitamin?",
        a: "Spirulina liefert bioverfügbares Eisen, B-Vitamine und Antioxidantien in einer ganzheitlichen Matrix. Gerade bei hohem Trainingsvolumen ist die natürliche Form besser absorbierbar als isolierte Synthetika.",
      },
      {
        q: "Ist es im Wettkampf erlaubt?",
        a: "Ja. Alle Inhaltsstoffe sind WADA-konform und werden zusätzlich durch Drittpartei auf Verunreinigungen getestet. Jede Charge ist rückverfolgbar.",
      },
    ],
  },
  {
    id: "enthusiasten",
    kicker: "Enthusiasten",
    title: "Für Fitness-Enthusiasten",
    intro:
      "Du trainierst nicht für Medaillen — du trainierst, um besser zu leben. Energie, Schlaf, Regeneration: die Basis für alles andere.",
    image: audienceEnthusiast,
    alt: "Person bei Yoga-Meditation zuhause",
    recommended: "Spirulina · Ashwagandha",
    faqs: [
      {
        q: "Brauche ich das, wenn ich nur 3-mal pro Woche trainiere?",
        a: "Gerade dann. Wer nicht 24/7 optimiert, profitiert am meisten von einer soliden Basis. Spirulina deckt Lücken in der Ernährung, Ashwagandha hilft bei Schlaf und Regeneration zwischen den Einheiten.",
      },
      {
        q: "Wie schnell merke ich etwas?",
        a: "Schlafqualität oft in der ersten Woche. Energie- und Stimmungseffekte nach 2–4 Wochen. Trainingsleistung mit Kreatin nach etwa 14 Tagen konsistenter Einnahme.",
      },
      {
        q: "Kann ich alle drei kombinieren?",
        a: "Ja, sie sind genau dafür entwickelt. Keine Wechselwirkungen, klare Dosierungen. Viele unserer Kunden nehmen den kompletten Stack als tägliche Routine.",
      },
    ],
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
              One Stack.<br />
              <span className="italic text-accent">Every Version of You.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Morgens im Gym. Tagsüber im Fokus. Abends in Regeneration.
              Drei essenzielle Supplements für ein Leben in voller Auflösung — klinisch dosiert, kompromisslos formuliert.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                className="rounded-none bg-foreground px-8 text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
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
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">Built for the Full Day</p>
            <h2 className="font-display text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Ein Tag. <span className="italic text-accent">Drei Facetten.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Du trainierst am Morgen, lieferst am Mittag, regenerierst in der Nacht.
              Kein anderer Mensch in jeder Phase — nur die beste Version von dir.
            </p>
          </div>

          <div className="space-y-px bg-border">
            {audiences.map((a, i) => (
              <div key={a.id} className="grid grid-cols-1 gap-0 bg-background md:grid-cols-12">
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className="aspect-[4/5] w-full overflow-hidden bg-surface md:aspect-auto md:h-full">
                    <img
                      src={a.image}
                      alt={a.alt}
                      loading="lazy"
                      width={1024}
                      height={1280}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-14">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                    {String(i + 1).padStart(2, "0")} / {a.kicker}
                  </p>
                  <h3 className="mt-6 font-display text-3xl font-light tracking-tight text-foreground md:text-4xl">
                    {a.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
                    {a.intro}
                  </p>

                  <Accordion type="single" collapsible className="mt-8 border-t border-border">
                    {a.faqs.map((f, idx) => (
                      <AccordionItem
                        key={idx}
                        value={`${a.id}-${idx}`}
                        className="border-b border-border"
                      >
                        <AccordionTrigger className="py-5 text-left text-sm font-normal text-foreground hover:no-underline md:text-base">
                          {f.q}
                        </AccordionTrigger>
                        <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                          {f.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>

                  <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Empfohlen: {a.recommended}
                  </p>
                </div>
              </div>
            ))}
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
