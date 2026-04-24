import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice, BUNDLE_REGULAR, BUNDLE_PRICE } from "@/data/products";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export const CartDrawer = () => {
  const { items, isOpen, setOpen, updateQuantity, removeItem, totalPrice, addBundle } =
    useCartStore();

  const subtotal = totalPrice();
  const hasBundle = items.some((i) => i.id === "bundle");
  const productCount = items.filter((i) => i.kind === "product").length;

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col bg-background p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="text-left font-display text-xl font-light tracking-tight text-foreground">
            Warenkorb
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" strokeWidth={1} />
            <p className="text-sm text-muted-foreground">Dein Warenkorb ist leer.</p>
            <button
              onClick={() => setOpen(false)}
              className="mt-2 text-xs uppercase tracking-[0.25em] text-foreground underline-offset-8 hover:underline"
            >
              Weiter stöbern →
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b border-border px-6 py-5"
                >
                  <div className="aspect-square h-20 w-20 shrink-0 overflow-hidden bg-surface">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                          {item.kind === "bundle" ? "Bundle" : item.meta}
                        </p>
                        <p className="mt-1 text-sm text-foreground">{item.name}</p>
                        {item.kind === "bundle" && (
                          <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                            {item.meta}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label="Entfernen"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <X className="h-4 w-4" strokeWidth={1.25} />
                      </button>
                    </div>
                    <div className="mt-auto flex items-end justify-between pt-3">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-foreground hover:bg-surface"
                          aria-label="Weniger"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                        <span className="min-w-[2rem] text-center font-mono text-xs text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-foreground hover:bg-surface"
                          aria-label="Mehr"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="font-mono text-sm text-foreground">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Upsell to bundle */}
              {!hasBundle && productCount >= 2 && (
                <div className="mx-6 my-6 border border-accent/40 bg-surface p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Tipp
                  </p>
                  <p className="mt-2 text-sm leading-snug text-foreground">
                    Nimm den vollen <span className="italic text-accent">Tagesstack</span>{" "}
                    und spare {formatPrice(BUNDLE_REGULAR - BUNDLE_PRICE)}.
                  </p>
                  <button
                    onClick={() => addBundle(1)}
                    className="mt-4 w-full bg-foreground py-2.5 text-[11px] uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
                  >
                    Bundle hinzufügen — {formatPrice(BUNDLE_PRICE)}
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-border px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Zwischensumme
                </span>
                <span className="font-display text-2xl font-light text-foreground">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Versand kostenlos · 60 Tage Garantie
              </p>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="mt-5 block w-full bg-foreground py-3.5 text-center text-xs uppercase tracking-[0.25em] text-background transition-colors hover:bg-accent hover:text-foreground"
              >
                Zur Kasse
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="mt-3 w-full py-2 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground"
              >
                Weiter einkaufen
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};