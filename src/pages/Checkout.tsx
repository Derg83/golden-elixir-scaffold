import { Link } from "react-router-dom";
import { SiteHeader } from "@/components/SiteHeader";
import { CartDrawer } from "@/components/CartDrawer";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/data/products";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

const Checkout = () => {
  const { items, totalPrice, clear } = useCartStore();
  const [placed, setPlaced] = useState(false);

  const handlePlace = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clear();
    toast({
      title: "Bestellung aufgegeben",
      description: "Wir haben dir eine Bestätigung per E-Mail geschickt.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <SiteHeader />
      <CartDrawer />

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">Kasse</p>
        <h1 className="font-display text-4xl font-light tracking-tight text-foreground md:text-5xl">
          {placed ? "Danke für deine Bestellung." : "Fast geschafft."}
        </h1>

        {placed ? (
          <div className="mt-10 border border-border bg-surface p-8">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Deine Bestellung ist eingegangen. Versand innerhalb von 24 Stunden.
            </p>
            <Link
              to="/"
              className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-foreground underline-offset-8 hover:underline"
            >
              Zurück zur Startseite →
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="mt-10 border border-border bg-surface p-8">
            <p className="text-sm text-muted-foreground">Dein Warenkorb ist leer.</p>
            <Link
              to="/"
              className="mt-6 inline-block text-xs uppercase tracking-[0.25em] text-foreground underline-offset-8 hover:underline"
            >
              Zurück zum Shop →
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
            <form onSubmit={handlePlace} className="space-y-5 md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Kontakt
              </p>
              <input
                required
                type="email"
                placeholder="E-Mail"
                className="w-full border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none"
              />
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Lieferadresse
              </p>
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Vorname" className="border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none" />
                <input required placeholder="Nachname" className="border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none" />
              </div>
              <input required placeholder="Straße & Hausnummer" className="w-full border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none" />
              <div className="grid grid-cols-3 gap-4">
                <input required placeholder="PLZ" className="border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none" />
                <input required placeholder="Stadt" className="col-span-2 border-b border-border bg-transparent py-3 text-sm placeholder:text-muted-foreground/60 focus:border-foreground focus:outline-none" />
              </div>
              <Button
                type="submit"
                size="lg"
                className="mt-8 w-full rounded-none bg-foreground text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
              >
                Bestellung aufgeben — {formatPrice(totalPrice())}
              </Button>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Demo — keine echte Zahlung
              </p>
            </form>

            <aside className="md:col-span-5">
              <div className="border border-border bg-surface p-6">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Zusammenfassung
                </p>
                <div className="space-y-4">
                  {items.map((it) => (
                    <div key={it.id} className="flex items-start justify-between gap-3 text-sm">
                      <div className="flex items-start gap-3">
                        <div className="aspect-square h-12 w-12 overflow-hidden bg-background">
                          <img src={it.image} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div>
                          <p className="text-foreground">{it.name}</p>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                            × {it.quantity}
                          </p>
                        </div>
                      </div>
                      <p className="font-mono text-foreground">{formatPrice(it.price * it.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-baseline justify-between border-t border-border pt-5">
                  <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Gesamt
                  </span>
                  <span className="font-display text-2xl font-light text-foreground">
                    {formatPrice(totalPrice())}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
};

export default Checkout;