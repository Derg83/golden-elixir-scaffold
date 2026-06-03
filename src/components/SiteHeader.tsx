import { Link } from "react-router-dom";
import { useCartStore } from "@/stores/cartStore";

export const SiteHeader = () => {
  const totalItems = useCartStore((s) => s.totalItems());
  const openCart = useCartStore((s) => s.openCart);

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 py-2.5 text-[11px] uppercase tracking-[0.25em]">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-accent sm:block" />
          <span>30 € sparen mit dem Tagesstack —</span>
          <Link to="/bundle" className="text-accent underline-offset-4 hover:underline">
            Bundle ansehen →
          </Link>
        </div>
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link to="/" className="font-display text-xl tracking-[0.3em] text-foreground">
            OBSIDIAN
          </Link>
          <nav className="hidden items-center gap-10 text-xs uppercase tracking-[0.2em] text-muted-foreground md:flex">
            <Link to="/#products" className="transition-colors hover:text-foreground">
              Produkte
            </Link>
            <Link to="/bundle" className="transition-colors hover:text-foreground">
              Bundle
            </Link>
            <Link to="/#science" className="transition-colors hover:text-foreground">
              Wissenschaft
            </Link>
            <Link to="/winning-ads" className="transition-colors hover:text-foreground text-accent">
              Winning Ads
            </Link>
            <Link to="/#kontakt" className="transition-colors hover:text-foreground">
              Kontakt
            </Link>
          </nav>
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <button className="hidden transition-colors hover:text-foreground sm:block">
              Konto
            </button>
            <button
              onClick={openCart}
              className="transition-colors hover:text-foreground"
              aria-label="Warenkorb öffnen"
            >
              Warenkorb ({totalItems})
            </button>
          </div>
        </div>
      </header>
    </>
  );
};