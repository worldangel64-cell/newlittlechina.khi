import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { menuSections, lunchMeals } from "@/data/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu · New Little China Restaurant Karachi" },
      {
        name: "description",
        content:
          "Full menu for New Little China Restaurant on Tariq Road Karachi — starters, soups, chicken, beef, prawn, fish, rice, noodles, beverages, and lunch deals.",
      },
      { property: "og:title", content: "Menu · New Little China Restaurant" },
      {
        property: "og:description",
        content:
          "Browse the complete menu with prices in PKR — Chinese starters, soups, mains, sea food, rice, and lunch specials.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <main className="bg-background text-foreground">
      <a
        href="https://www.foodpanda.pk/restaurant/s1ud/new-little-china"
        target="_blank"
        rel="noreferrer"
        className="action-link fixed bottom-5 right-5 z-50 shadow-2xl"
        aria-label="Order Now from New Little China"
      >
        Order Now
        <ArrowRight className="h-4 w-4" />
      </a>

      <section className="border-b border-border/60">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-8 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <div>
            <p className="eyebrow">Menu · Prices in PKR</p>
            <h1 className="font-display text-5xl leading-none sm:text-6xl lg:text-7xl">
              Our Menu
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
              Classic Chinese dishes wok-fired to order. Many starters and soups come in half and
              full portions — great for sharing.
            </p>
          </div>

          <nav aria-label="Menu sections" className="flex flex-wrap gap-2">
            {menuSections.map((section) => (
              <a
                key={section.title}
                href={`#${slug(section.title)}`}
                className="service-chip hover:border-foreground/40"
              >
                {section.title}
              </a>
            ))}
            <a href="#lunch" className="service-chip hover:border-foreground/40">
              Lunch Deals
            </a>
          </nav>
        </div>
      </section>

      <section className="section-shell space-y-16">
        {menuSections.map((section) => (
          <div key={section.title} id={slug(section.title)} className="scroll-mt-24">
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-border/60 pb-4">
              <h2 className="font-display text-3xl sm:text-4xl">{section.title}</h2>
              {section.hasHalfFull && (
                <p className="eyebrow shrink-0 text-right">Half / Full</p>
              )}
            </div>
            <ul className="divide-y divide-border/50">
              {section.items.map((item) => (
                <li
                  key={(item.number ?? "") + item.name}
                  className="flex items-baseline justify-between gap-6 py-3"
                >
                  <div className="flex min-w-0 items-baseline gap-3">
                    {item.number && (
                      <span className="shrink-0 font-mono text-xs text-muted-foreground">
                        {item.number}.
                      </span>
                    )}
                    <span className="text-base text-foreground">{item.name}</span>
                  </div>
                  <div className="shrink-0 font-mono text-sm tabular-nums text-muted-foreground">
                    {section.hasHalfFull ? (
                      <span>
                        {item.half ? `Rs. ${item.half}` : "—"}
                        <span className="mx-2 opacity-40">/</span>
                        {item.full ? `Rs. ${item.full}` : "—"}
                      </span>
                    ) : (
                      <span>Rs. {item.price}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div id="lunch" className="scroll-mt-24">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-border/60 pb-4">
            <h2 className="font-display text-3xl sm:text-4xl">Lunch Deals</h2>
            <p className="eyebrow shrink-0 text-right">Free Pepsi included</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lunchMeals.map((meal) => (
              <article key={meal.name} className="dish-card">
                <div className="flex items-baseline justify-between">
                  <h3 className="dish-title">{meal.name}</h3>
                  <span className="font-mono text-sm tabular-nums text-muted-foreground">
                    Rs. {meal.price}
                  </span>
                </div>
                <ul className="mt-3 space-y-1 text-sm leading-6 text-muted-foreground">
                  {meal.items.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
