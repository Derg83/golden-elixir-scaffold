import { useState, useMemo } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { CartDrawer } from "@/components/CartDrawer";
import {
  winningAds,
  winningAccounts,
  type Platform,
  type AudienceSegment,
  type WinningAd,
  type WinningAccount,
  AUDIENCE_LABELS,
  PLATFORM_LABELS,
} from "@/data/winningAds";

type ViewMode = "ads" | "accounts";
type FilterPlatform = Platform | "all";
type FilterType = "all" | "paid" | "organic";

const PLATFORM_COLORS: Record<Platform, string> = {
  tiktok: "text-pink-400 border-pink-400/40 bg-pink-400/5",
  instagram: "text-purple-400 border-purple-400/40 bg-purple-400/5",
  facebook: "text-blue-400 border-blue-400/40 bg-blue-400/5",
};

const PLATFORM_DOT: Record<Platform, string> = {
  tiktok: "bg-pink-400",
  instagram: "bg-purple-400",
  facebook: "bg-blue-400",
};

const SCORE_COLOR = (score: number) => {
  if (score >= 92) return "text-accent border-accent/50 bg-accent/10";
  if (score >= 85) return "text-emerald-400 border-emerald-400/40 bg-emerald-400/5";
  return "text-yellow-400 border-yellow-400/40 bg-yellow-400/5";
};

function ScoreBar({ score }: { score: number }) {
  return (
    <div className="mt-3 flex items-center gap-3">
      <div className="flex-1 h-1 bg-border overflow-hidden">
        <div
          className="h-full bg-accent transition-all"
          style={{ width: `${score}%` }}
        />
      </div>
      <span className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] ${SCORE_COLOR(score)}`}>
        Score {score}
      </span>
    </div>
  );
}

function PlatformBadge({ platform }: { platform: Platform }) {
  return (
    <span className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] ${PLATFORM_COLORS[platform]}`}>
      {PLATFORM_LABELS[platform]}
    </span>
  );
}

function AdCard({ ad }: { ad: WinningAd }) {
  return (
    <article className="flex flex-col bg-background border border-border/60 p-6 transition-colors hover:border-accent/30 hover:bg-surface">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <PlatformBadge platform={ad.platform} />
          <span className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] ${
            ad.type === "paid"
              ? "text-orange-400 border-orange-400/40 bg-orange-400/5"
              : "text-emerald-400 border-emerald-400/40 bg-emerald-400/5"
          }`}>
            {ad.type === "paid" ? "Paid Ad" : "Organic"}
          </span>
          {ad.aiGenerated && (
            <span className="border border-violet-400/40 bg-violet-400/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-violet-400">
              KI-Creative
            </span>
          )}
        </div>
        {ad.runningDays && (
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">
            {ad.runningDays}d aktiv
          </span>
        )}
      </div>

      {/* Hook */}
      <p className="mt-4 font-display text-base font-light leading-snug text-foreground md:text-lg">
        "{ad.hook}"
      </p>

      {/* Format + Visual */}
      <div className="mt-3 space-y-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">{ad.format}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{ad.visual}</p>
      </div>

      {/* Copy excerpt */}
      <blockquote className="mt-4 border-l-2 border-accent/30 pl-4 text-sm text-muted-foreground italic leading-relaxed">
        {ad.copyExcerpt}
      </blockquote>

      {/* Metrics */}
      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border/60 pt-4">
        {ad.metrics.hookRate !== undefined && (
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">Hook-Rate</p>
            <p className="mt-0.5 font-mono text-sm text-foreground">{ad.metrics.hookRate}%</p>
          </div>
        )}
        {ad.metrics.ctr !== undefined && (
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">CTR</p>
            <p className="mt-0.5 font-mono text-sm text-foreground">{ad.metrics.ctr}%</p>
          </div>
        )}
        {ad.metrics.engagementRate !== undefined && (
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">Engagement</p>
            <p className="mt-0.5 font-mono text-sm text-foreground">{ad.metrics.engagementRate}%</p>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-4 flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">CTA</span>
        <span className="text-xs text-foreground">"{ad.cta}"</span>
      </div>

      {/* Score bar */}
      <ScoreBar score={ad.metrics.score} />

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {ad.tags.map((tag) => (
          <span
            key={tag}
            className="border border-border/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground/70"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Product */}
      <div className="mt-4 border-t border-border/40 pt-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/50">Produkt — </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">{ad.product}</span>
      </div>
    </article>
  );
}

function AccountCard({ acc }: { acc: WinningAccount }) {
  return (
    <article className="flex flex-col bg-background border border-border/60 p-6 transition-colors hover:border-accent/30 hover:bg-surface">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={`h-2 w-2 rounded-full ${PLATFORM_DOT[acc.platform]}`} />
          <div>
            <p className="font-display text-base font-light text-foreground">{acc.handle}</p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground/60">{acc.name}</p>
          </div>
        </div>
        <PlatformBadge platform={acc.platform} />
      </div>

      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">{acc.niche}</p>

      <div className="mt-4 grid grid-cols-3 gap-3 border border-border/40 p-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">Follower</p>
          <p className="mt-0.5 font-mono text-sm text-foreground">{acc.followers}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">Ø Views</p>
          <p className="mt-0.5 font-mono text-sm text-foreground">{acc.avgViews}</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">Engagement</p>
          <p className="mt-0.5 font-mono text-sm text-foreground">{acc.engagementRate}%</p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">Warum relevant — </span>
          <span className="text-xs text-muted-foreground">{acc.whyRelevant}</span>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/60">Content-Typ — </span>
          <span className="text-xs text-muted-foreground">{acc.contentType}</span>
        </div>
      </div>

      <ScoreBar score={acc.score} />

      <div className="mt-4 flex flex-wrap gap-1.5">
        {acc.audience.filter((a) => a !== "all").map((seg) => (
          <span
            key={seg}
            className="border border-border/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground/70"
          >
            {AUDIENCE_LABELS[seg]}
          </span>
        ))}
      </div>
    </article>
  );
}

const WinningAdsPage = () => {
  const [platform, setPlatform] = useState<FilterPlatform>("all");
  const [audience, setAudience] = useState<AudienceSegment>("all");
  const [adType, setAdType] = useState<FilterType>("all");
  const [view, setView] = useState<ViewMode>("ads");
  const [aiOnly, setAiOnly] = useState(false);

  const filteredAds = useMemo(() => {
    return winningAds
      .filter((ad) => platform === "all" || ad.platform === platform)
      .filter((ad) => audience === "all" || ad.audience.includes(audience))
      .filter((ad) => adType === "all" || ad.type === adType)
      .filter((ad) => !aiOnly || ad.aiGenerated)
      .sort((a, b) => b.metrics.score - a.metrics.score);
  }, [platform, audience, adType, aiOnly]);

  const filteredAccounts = useMemo(() => {
    return winningAccounts
      .filter((acc) => platform === "all" || acc.platform === platform)
      .filter((acc) => audience === "all" || acc.audience.includes(audience))
      .sort((a, b) => b.score - a.score);
  }, [platform, audience]);

  const platformOptions: FilterPlatform[] = ["all", "tiktok", "instagram", "facebook"];
  const audienceOptions: AudienceSegment[] = ["all", "athletes", "professionals", "enthusiasts"];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <SiteHeader />
      <CartDrawer />

      {/* PAGE HEADER */}
      <section className="border-b border-border/60 bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Internes Analyse-Tool
          </p>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-4xl font-light tracking-tight text-foreground md:text-5xl">
                Winning Ads <span className="italic text-accent">Fetcher</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Winning Ads, organische Creatives und Top-Accounts für TikTok, Instagram und Facebook —
                gefiltert nach Zielgruppe, Plattform und Creative-Typ. Scoring basiert auf Hook-Rate, CTR und Engagement.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              {winningAds.length} Ads · {winningAccounts.length} Accounts indexiert
            </div>
          </div>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="sticky top-16 z-30 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">

            {/* View toggle */}
            <div className="flex items-center gap-0 border border-border/60">
              {(["ads", "accounts"] as ViewMode[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                    view === v
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {v === "ads" ? `Ads (${filteredAds.length})` : `Accounts (${filteredAccounts.length})`}
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Platform */}
              <div className="flex items-center gap-0 border border-border/60">
                {platformOptions.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                      platform === p
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p === "all" ? "Alle" : PLATFORM_LABELS[p]}
                  </button>
                ))}
              </div>

              {/* Audience */}
              <div className="flex items-center gap-0 border border-border/60">
                {audienceOptions.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAudience(a)}
                    className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                      audience === a
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {a === "all" ? "Alle" : AUDIENCE_LABELS[a]}
                  </button>
                ))}
              </div>

              {view === "ads" && (
                <>
                  {/* Ad type */}
                  <div className="flex items-center gap-0 border border-border/60">
                    {(["all", "paid", "organic"] as FilterType[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setAdType(t)}
                        className={`px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                          adType === t
                            ? "bg-foreground text-background"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {t === "all" ? "Paid + Organic" : t === "paid" ? "Paid" : "Organic"}
                      </button>
                    ))}
                  </div>

                  {/* AI only toggle */}
                  <button
                    onClick={() => setAiOnly((v) => !v)}
                    className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors ${
                      aiOnly
                        ? "border-violet-400/60 bg-violet-400/10 text-violet-400"
                        : "border-border/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    KI-Creatives {aiOnly ? "✓" : ""}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-6 py-12 md:py-16">

        {view === "ads" ? (
          <>
            {filteredAds.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="font-display text-2xl font-light text-muted-foreground">
                  Keine Ads für diese Filter-Kombination.
                </p>
                <p className="mt-3 text-sm text-muted-foreground/60">
                  Filter anpassen, um Ergebnisse zu sehen.
                </p>
              </div>
            ) : (
              <>
                {/* Top winner spotlight */}
                {filteredAds[0] && (
                  <div className="mb-8">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="h-px flex-1 bg-border/60" />
                      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                        Top Performer
                      </p>
                      <span className="h-px flex-1 bg-border/60" />
                    </div>
                    <div className="ring-1 ring-accent/40">
                      <AdCard ad={filteredAds[0]} />
                    </div>
                  </div>
                )}

                {/* Ad grid */}
                {filteredAds.length > 1 && (
                  <>
                    <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
                      Alle Ergebnisse — nach Score sortiert
                    </p>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {filteredAds.slice(1).map((ad) => (
                        <AdCard key={ad.id} ad={ad} />
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        ) : (
          <>
            {filteredAccounts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <p className="font-display text-2xl font-light text-muted-foreground">
                  Keine Accounts für diese Filter.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-border/60" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">
                    Winning Accounts — nach Relevanz-Score sortiert
                  </p>
                  <span className="h-px flex-1 bg-border/60" />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {filteredAccounts.map((acc) => (
                    <AccountCard key={acc.id} acc={acc} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* FRAMEWORK SECTION */}
      <section className="border-t border-border/60 bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <p className="mb-8 text-xs uppercase tracking-[0.35em] text-muted-foreground">Creative Framework</p>
          <h2 className="font-display text-3xl font-light tracking-tight text-foreground md:text-4xl">
            Was macht ein <span className="italic text-accent">Winning Creative</span>?
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-px bg-border md:grid-cols-4">
            {[
              {
                label: "01 — Hook",
                title: "Erster Satz entscheidet",
                desc: "TikTok: unter 3 Sek. fesseln. Instagram: visueller Pattern Interrupt. Facebook: starke Behauptung oder Frage. Hook-Rate über 60 % ist das Ziel.",
              },
              {
                label: "02 — Relevanz",
                title: "Zielgruppe präzise ansprechen",
                desc: "Athleten reagieren auf Performance. Professionals auf Zeit-Effizienz. Enthusiasten auf Wissenschaft. Eine Audience — eine Botschaft.",
              },
              {
                label: "03 — Beweis",
                title: "Social Proof & Daten",
                desc: "Klinische Studien, echte Reviews, transparente Inhaltsstoffe. Für unsere Zielgruppe sind Zahlen wichtiger als Versprechen.",
              },
              {
                label: "04 — CTA",
                title: "Ein klares nächstes Schritt",
                desc: "Keine zwei CTAs. Entweder Link in Bio, Kommentar-Trigger oder direkter Shop-Link — nie beides gleichzeitig.",
              },
            ].map((item) => (
              <div key={item.label} className="bg-surface p-8 md:p-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                  {item.label}
                </p>
                <h3 className="mt-4 font-display text-xl font-light text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Scoring Legend */}
          <div className="mt-12 border border-border/60 p-8 md:p-10">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/60">
              Score-Methodik
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">92–100 — Elite</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Hook-Rate &gt;65 %, CTR &gt;5 %, nachgewiesene Sales-Skalierung. Sofort adaptierbar.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">85–91 — Strong</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Solide Performance, hohe Engagement-Rates. Gut für A/B-Tests als Variation.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-yellow-400">80–84 — Watch</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Trend erkennbar, noch nicht skaliert. Beobachten und bei Wachstum aufgreifen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WinningAdsPage;
