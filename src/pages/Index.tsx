import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteHeader } from "@/components/SiteHeader";
import { CartDrawer } from "@/components/CartDrawer";
import { useCartStore } from "@/stores/cartStore";
import {
  products,
  formatPrice,
  BUNDLE_PRICE,
  BUNDLE_REGULAR,
  BUNDLE_SAVINGS,
} from "@/data/products";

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
  const addProduct = useCartStore((s) => s.addProduct);
  const addBundle = useCartStore((s) => s.addBundle);
  const hero = products[0];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <SiteHeader />
      <CartDrawer />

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
                asChild
                className="rounded-none bg-foreground px-8 text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
              >
                <Link to="/bundle">Bundle sichern — {formatPrice(BUNDLE_SAVINGS)} sparen</Link>
              </Button>
              <a
                href="#products"
                className="text-xs uppercase tracking-[0.25em] text-muted-foreground underline-offset-8 transition-colors hover:text-foreground hover:underline"
              >
                Einzelprodukte ansehen →
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" /> 4.9 / 5 — 2.300+ Bewertungen
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" /> Versand 24 h
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" /> 60 Tage Garantie
              </span>
            </div>
          </div>
          <div className="relative md:col-span-5">
            <Link to={`/product/${hero.slug}`} className="block">
              <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
                <img
                  src={hero.image}
                  alt={`OBSIDIAN ${hero.name}`}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
            </Link>
            <div className="absolute -bottom-4 -left-4 hidden border border-border bg-background px-4 py-3 md:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">N° 001</p>
              <p className="mt-1 text-sm text-foreground">{hero.name}</p>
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
            <Link to="/bundle" className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground md:block">
              Bundle ansehen →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            {products.map((p, i) => (
              <article key={p.slug} className="group relative flex flex-col bg-background p-8 transition-colors hover:bg-surface">
                <Link to={`/product/${p.slug}`} className="block">
                  <div className="aspect-square w-full overflow-hidden bg-surface">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <div className="mt-8 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        N° {String(i + 1).padStart(3, "0")}
                      </p>
                      <span className="border border-accent/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        {p.role}
                      </span>
                    </div>
                    <Link to={`/product/${p.slug}`}>
                      <h3 className="mt-2 font-display text-2xl font-light text-foreground hover:text-accent">{p.name}</h3>
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                  </div>
                  <p className="font-mono text-sm text-foreground">{formatPrice(p.price)}</p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-border pt-5">
                  {p.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-2 h-px w-3 shrink-0 bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={() => addProduct(p, 1)}
                    className="w-full border border-border py-3 text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background"
                  >
                    In den Warenkorb
                  </button>
                  <Link
                    to={`/product/${p.slug}`}
                    className="text-center text-[11px] uppercase tracking-[0.25em] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline"
                  >
                    Details ansehen →
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* TAGESSTACK BUNDLE — standalone */}
      <section id="bundle" className="border-b border-border/60 bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-20">
            {/* LEFT — Visual stack of products */}
            <div className="md:col-span-6">
              <div className="grid grid-cols-3 gap-px bg-border">
                {products.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/product/${p.slug}`}
                    className="group aspect-[3/4] overflow-hidden bg-background"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-px grid grid-cols-3 gap-px bg-border">
                {products.map((p) => (
                  <div key={p.slug} className="bg-background p-4 md:p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      {p.role}
                    </p>
                    <p className="mt-2 text-xs leading-snug text-foreground md:text-sm">
                      {p.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Offer */}
            <div className="flex flex-col justify-center md:col-span-6">
              <p className="mb-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">
                Edition Bundle — 30 Tage
              </p>
              <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
                Der komplette <br />
                <span className="italic text-accent">Tagesstack.</span>
              </h2>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground">
                Kreatin am Morgen, Spirulina am Mittag, Ashwagandha am Abend.
                Ein durchdachtes Protokoll für 30 Tage — als Bundle{" "}
                {formatPrice(BUNDLE_SAVINGS)} günstiger als der Einzelkauf.
              </p>

              {/* What's included — line items */}
              <ul className="mt-10 space-y-4 border-t border-border pt-8">
                {products.map((p) => (
                  <li
                    key={p.slug}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-px w-3 bg-accent" />
                      <span className="text-foreground">{p.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {p.role}
                      </span>
                    </div>
                    <span className="font-mono text-muted-foreground line-through">
                      {formatPrice(p.price)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Price block */}
              <div className="mt-8 border-t border-border pt-8">
                <div className="flex items-baseline gap-4">
                  <p className="font-display text-5xl font-light text-foreground md:text-6xl">
                    {formatPrice(BUNDLE_PRICE)}
                  </p>
                  <p className="font-mono text-sm text-muted-foreground line-through">
                    {formatPrice(BUNDLE_REGULAR)}
                  </p>
                  <span className="ml-auto border border-accent/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    − {formatPrice(BUNDLE_SAVINGS)} sparen
                  </span>
                </div>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Kostenloser Versand · 60 Tage Garantie · Jederzeit kündbar
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Button
                  onClick={() => addBundle(1)}
                  size="lg"
                  className="rounded-none bg-foreground px-8 text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
                >
                  Bundle in den Warenkorb
                </Button>
                <Link
                  to="/bundle"
                  className="text-xs uppercase tracking-[0.25em] text-muted-foreground underline-offset-8 transition-colors hover:text-foreground hover:underline"
                >
                  Mehr erfahren →
                </Link>
              </div>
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

      {/* COMPARISON / PRICING */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mb-16 text-center">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Wähle dein Format
            </p>
            <h2 className="font-display text-4xl font-light tracking-tight text-foreground md:text-5xl">
              Drei Wege, <span className="italic text-accent">einen Stack</span> zu nehmen.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            {/* SINGLE */}
            <div className="bg-background p-8 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Option A</p>
              <h3 className="mt-3 font-display text-2xl font-light text-foreground">Einzelkauf</h3>
              <p className="mt-2 text-sm text-muted-foreground">Ein Produkt, wenn du nur eines brauchst.</p>
              <p className="mt-8 font-display text-4xl font-light text-foreground">ab {formatPrice(36)}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">pro Produkt</p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-border" /><span>1 Produkt deiner Wahl</span></li>
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-border" /><span>Einmalige Lieferung</span></li>
                <li className="flex items-start gap-3 opacity-50"><span className="mt-2 h-px w-3 shrink-0 bg-border" /><span>Kein Bundle-Rabatt</span></li>
              </ul>
              <a href="#products" className="mt-10 block w-full border border-border py-3 text-center text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background">
                Produkte ansehen
              </a>
            </div>

            {/* BUNDLE — highlighted */}
            <div className="relative bg-background p-8 ring-1 ring-accent md:p-10">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-background">
                Bestseller
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">Option B</p>
              <h3 className="mt-3 font-display text-2xl font-light text-foreground">Tagesstack Bundle</h3>
              <p className="mt-2 text-sm text-muted-foreground">Alle drei Produkte für 30 Tage.</p>
              <div className="mt-8 flex items-baseline gap-3">
                <p className="font-display text-4xl font-light text-foreground">{formatPrice(BUNDLE_PRICE)}</p>
                <p className="font-mono text-sm text-muted-foreground line-through">{formatPrice(BUNDLE_REGULAR)}</p>
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{formatPrice(BUNDLE_SAVINGS)} sparen — einmalig</p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent" /><span>Kreatin · Spirulina · Ashwagandha</span></li>
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent" /><span>Komplettes 30-Tage-Protokoll</span></li>
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent" /><span>Kostenloser Versand</span></li>
              </ul>
              <button
                onClick={() => addBundle(1)}
                className="mt-10 block w-full bg-foreground py-3 text-center text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
              >
                Bundle in den Warenkorb
              </button>
            </div>

            {/* SUBSCRIPTION */}
            <div className="bg-background p-8 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Option C</p>
              <h3 className="mt-3 font-display text-2xl font-light text-foreground">Bundle im Abo</h3>
              <p className="mt-2 text-sm text-muted-foreground">Monatlich, ohne Aufwand, jederzeit kündbar.</p>
              <div className="mt-8 flex items-baseline gap-3">
                <p className="font-display text-4xl font-light text-foreground">{formatPrice(BUNDLE_PRICE * 0.9)}</p>
                <p className="font-mono text-sm text-muted-foreground">/ Monat</p>
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">10 % zusätzlich sparen</p>
              <ul className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent" /><span>Pünktliche Nachlieferung</span></li>
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent" /><span>Pausieren oder kündigen jederzeit</span></li>
                <li className="flex items-start gap-3"><span className="mt-2 h-px w-3 shrink-0 bg-accent" /><span>Bevorzugter Zugang zu neuen Drops</span></li>
              </ul>
              <Link to="/bundle" className="mt-10 block w-full border border-border py-3 text-center text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-background">
                Abo starten
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-b border-border/60 bg-foreground text-background">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.35em] text-accent">
            Letzter Schritt
          </p>
          <h2 className="font-display text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
            Bereit für die <span className="italic text-accent">beste Version</span> deines Tages?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-background/70">
            Starte mit dem Tagesstack — {formatPrice(BUNDLE_SAVINGS)} sparen, kostenloser Versand, 60 Tage Geld-zurück-Garantie.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-none bg-accent px-8 text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              <Link to="/bundle">Bundle jetzt sichern</Link>
            </Button>
            <a
              href="#products"
              className="text-xs uppercase tracking-[0.25em] text-background/70 underline-offset-8 transition-colors hover:text-accent hover:underline"
            >
              Erst einzeln testen →
            </a>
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
                  {products.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/product/${p.slug}`} className="hover:text-foreground">{p.name}</Link>
                    </li>
                  ))}
                  <li><Link to="/bundle" className="hover:text-foreground">Tagesstack Bundle</Link></li>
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