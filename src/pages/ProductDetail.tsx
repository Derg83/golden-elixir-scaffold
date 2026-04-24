import { Link, useParams, Navigate } from "react-router-dom";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { CartDrawer } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCartStore } from "@/stores/cartStore";
import {
  getProductBySlug,
  products,
  formatPrice,
  BUNDLE_PRICE,
  BUNDLE_REGULAR,
  BUNDLE_SAVINGS,
} from "@/data/products";
import { Minus, Plus } from "lucide-react";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const [qty, setQty] = useState(1);
  const addProduct = useCartStore((s) => s.addProduct);
  const addBundle = useCartStore((s) => s.addBundle);

  if (!product) return <Navigate to="/" replace />;

  const others = products.filter((p) => p.slug !== product.slug);
  const idx = products.findIndex((p) => p.slug === product.slug);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <SiteHeader />
      <CartDrawer />

      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-6 pt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Shop</Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      {/* MAIN */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-12 md:grid-cols-12 md:gap-20 md:py-20">
        {/* IMAGE */}
        <div className="md:col-span-7">
          <div className="aspect-[4/5] w-full overflow-hidden bg-surface">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            {[product.image, product.image, product.image].map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden border border-border bg-surface">
                <img src={src} alt="" className="h-full w-full object-cover opacity-80" />
              </div>
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              N° {String(idx + 1).padStart(3, "0")}
            </p>
            <span className="border border-accent/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {product.role}
            </span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 text-base text-muted-foreground">{product.tagline}</p>

          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <ul className="mt-8 space-y-2 border-t border-border pt-6">
            {product.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-foreground">
                <span className="mt-2 h-px w-3 shrink-0 bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-baseline gap-4 border-t border-border pt-6">
            <p className="font-display text-4xl font-light text-foreground">
              {formatPrice(product.price)}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              30 Tage Vorrat
            </p>
          </div>

          <div className="mt-6 flex items-stretch gap-3">
            <div className="flex items-center border border-border">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3 py-3 hover:bg-surface"
                aria-label="Weniger"
              >
                <Minus className="h-3 w-3" strokeWidth={1.5} />
              </button>
              <span className="min-w-[2.5rem] text-center font-mono text-sm">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-3 py-3 hover:bg-surface"
                aria-label="Mehr"
              >
                <Plus className="h-3 w-3" strokeWidth={1.5} />
              </button>
            </div>
            <Button
              onClick={() => addProduct(product, qty)}
              size="lg"
              className="flex-1 rounded-none bg-foreground text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
            >
              In den Warenkorb
            </Button>
          </div>

          {/* Bundle upsell */}
          <div className="mt-8 border border-accent/40 bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Spar-Tipp
            </p>
            <p className="mt-2 text-sm leading-snug text-foreground">
              Mit allen drei Produkten als <span className="italic text-accent">Tagesstack</span>{" "}
              sparst du {formatPrice(BUNDLE_SAVINGS)} —{" "}
              <span className="text-foreground">{formatPrice(BUNDLE_PRICE)}</span> statt{" "}
              <span className="line-through">{formatPrice(BUNDLE_REGULAR)}</span>.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                onClick={() => addBundle(1)}
                className="bg-foreground px-5 py-2.5 text-[11px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
              >
                Bundle hinzufügen
              </button>
              <Link
                to="/bundle"
                className="px-2 py-2.5 text-[11px] uppercase tracking-[0.25em] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline"
              >
                Mehr erfahren →
              </Link>
            </div>
          </div>

          <Accordion type="single" collapsible className="mt-10 border-t border-border">
            <AccordionItem value="details" className="border-b border-border">
              <AccordionTrigger className="py-5 text-left text-sm font-normal text-foreground hover:no-underline">
                Details
              </AccordionTrigger>
              <AccordionContent className="pb-5">
                <dl className="space-y-3 text-sm">
                  {product.details.map((d) => (
                    <div key={d.label} className="flex justify-between gap-6">
                      <dt className="text-muted-foreground">{d.label}</dt>
                      <dd className="text-right text-foreground">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="protocol" className="border-b border-border">
              <AccordionTrigger className="py-5 text-left text-sm font-normal text-foreground hover:no-underline">
                Einnahme-Protokoll
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {product.protocol}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="ship" className="border-b border-border">
              <AccordionTrigger className="py-5 text-left text-sm font-normal text-foreground hover:no-underline">
                Versand & Rückgabe
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                Versand innerhalb von 24 Stunden. Kostenlos in der EU.
                60 Tage Geld-zurück-Garantie ohne Wenn und Aber.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Other products */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="mb-8 text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Vervollständige den Stack
          </p>
          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
            {others.map((p) => (
              <Link
                key={p.slug}
                to={`/product/${p.slug}`}
                className="group flex items-center gap-6 bg-background p-6 transition-colors hover:bg-surface"
              >
                <div className="aspect-square h-24 w-24 shrink-0 overflow-hidden bg-surface">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">{p.role}</p>
                  <p className="mt-1 font-display text-xl font-light text-foreground">{p.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
                </div>
                <p className="font-mono text-sm text-foreground">{formatPrice(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;