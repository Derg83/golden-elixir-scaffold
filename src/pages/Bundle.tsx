import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { CartDrawer } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCartStore } from "@/stores/cartStore";
import { products, formatPrice, BUNDLE_PRICE, BUNDLE_REGULAR, BUNDLE_SAVINGS } from "@/data/products";

const bundleFaqs = [
  {
    q: "Was spare ich mit dem Bundle?",
    a: `${formatPrice(BUNDLE_SAVINGS)} gegenüber dem Einzelkauf. Statt ${formatPrice(BUNDLE_REGULAR)} zahlst du ${formatPrice(BUNDLE_PRICE)} für den vollen 30-Tage-Stack — bei monatlichem Abo zusätzlich 10 % Rabatt.`,
  },
  {
    q: "Wie lange reicht ein Bundle?",
    a: "Genau 30 Tage bei täglicher Einnahme aller drei Produkte nach Protokoll. Das Abo liefert pünktlich nach, bevor dir etwas ausgeht.",
  },
  {
    q: "Kann ich das Abo jederzeit pausieren?",
    a: "Jederzeit pausieren, anpassen oder kündigen — direkt im Konto, ohne E-Mail an den Support.",
  },
];

const Bundle = () => {
  const addBundle = useCartStore((s) => s.addBundle);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <SiteHeader />
      <CartDrawer />

      {/* HERO */}
      <section className="border-b border-border/60 bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-20 md:grid-cols-12 md:gap-20 md:py-28">
          <div className="md:col-span-6">
            <div className="grid grid-cols-3 gap-px bg-border">
              {products.map((p) => (
                <div key={p.slug} className="aspect-[3/4] overflow-hidden bg-background">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
            <div className="mt-px grid grid-cols-3 gap-px bg-border">
              {products.map((p) => (
                <div key={p.slug} className="bg-background p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{p.role}</p>
                  <p className="mt-2 text-xs leading-snug text-foreground">{p.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center md:col-span-6">
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">
              Edition Bundle — 30 Tage
            </p>
            <h1 className="font-display text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
              Der komplette <br />
              <span className="italic text-accent">Tagesstack.</span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground">
              Kreatin am Morgen, Spirulina am Mittag, Ashwagandha am Abend.
              Ein durchdachtes Protokoll für 30 Tage — als Bundle{" "}
              {formatPrice(BUNDLE_SAVINGS)} günstiger als der Einzelkauf.
            </p>

            <div className="mt-10 border-t border-border pt-8">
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
                Im Abo: {formatPrice(BUNDLE_PRICE * 0.9)} / Monat · jederzeit kündbar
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
                to="/#products"
                className="text-xs uppercase tracking-[0.25em] text-muted-foreground underline-offset-8 transition-colors hover:text-foreground hover:underline"
              >
                Einzeln ansehen →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <p className="mb-12 text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Was im Bundle steckt
          </p>
          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            {products.map((p, i) => (
              <article key={p.slug} className="bg-background p-8">
                <div className="aspect-square w-full overflow-hidden bg-surface">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      Schritt {i + 1}
                    </p>
                    <span className="border border-accent/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      {p.role}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-light text-foreground">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                  <Link
                    to={`/product/${p.slug}`}
                    className="mt-5 inline-block text-xs uppercase tracking-[0.25em] text-foreground underline-offset-8 hover:underline"
                  >
                    Produktdetails →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border/60 bg-surface">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <p className="mb-8 text-xs uppercase tracking-[0.35em] text-muted-foreground">FAQ</p>
          <Accordion type="single" collapsible className="border-t border-border">
            {bundleFaqs.map((f, i) => (
              <AccordionItem key={i} value={`b-${i}`} className="border-b border-border">
                <AccordionTrigger className="py-5 text-left text-base font-normal text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
};

export default Bundle;