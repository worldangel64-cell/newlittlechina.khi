import { ArrowRight, Clock3, MapPin, Phone, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";
import heroImage from "@/assets/new-little-china-hero.jpg";

const highlights = [
  { label: "Rating", value: "3.9/5", detail: "713 Google reviews" },
  { label: "Dining", value: "Dine-in", detail: "Takeout & delivery too" },
  { label: "Hours", value: "Opens 6:30 PM", detail: "Evening service" },
];

const featuredDishes = [
  {
    name: "Chicken Corn Soup",
    description: "Silky, comforting broth with shredded chicken and sweet corn.",
  },
  {
    name: "New Little China Special Rice",
    description: "Wok-tossed signature rice layered with egg, vegetables, and savory depth.",
  },
  {
    name: "Chicken Manchurian",
    description: "Crisp chicken in glossy chili gravy with bold restaurant-style flavor.",
  },
];

const reviews = [
  {
    author: "sierra 90",
    text: "A good place to celebrate your loved ones birthday or have small events. Taste was good and the separate ballroom adds flexibility for gatherings.",
  },
  {
    author: "Adeem Syed Muhammad",
    text: "Top notch service. Soup was served in 5 minutes and the main course arrived hot and full of flavor.",
  },
  {
    author: "highskysolution access",
    text: "Amazing lunch experience — especially the Hot & Sour Soup and Chicken Wings. Fresh, tasty, and satisfying.",
  },
];

const serviceModes = ["Dine-in", "Takeout", "Delivery"];

export function RestaurantHome() {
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
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-6 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow">Karachi · Chinese restaurant</p>
              <h1 className="font-display text-5xl leading-none text-foreground sm:text-6xl lg:text-7xl">
                New Little China
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/menu" className="action-link">
                View menu
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                className="action-link action-link-secondary"
                href="https://foodpanda.pk"
                target="_blank"
                rel="noreferrer"
              >
                Order online
              </a>
            </div>
          </header>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="space-y-8">
              <div className="space-y-5">
                <p className="eyebrow">Tariq Road · PECHS</p>
                <p className="max-w-2xl text-balance font-display text-4xl leading-[0.95] sm:text-5xl lg:text-6xl">
                  Classic Chinese favorites in a warm dining room made for family dinners,
                  celebrations, and easy weeknight comfort.
                </p>
                <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Known for fast service, signature rice, and comforting soups, this Karachi spot
                  blends familiar crowd-pleasers with a polished restaurant feel.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {highlights.map((item) => (
                  <article key={item.label} className="panel-card">
                    <p className="panel-label">{item.label}</p>
                    <p className="panel-value">{item.value}</p>
                    <p className="panel-detail">{item.detail}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="hero-frame">
              <img
                src={heroImage}
                alt="Chicken corn soup, special fried rice, and crispy chicken served on a warmly lit restaurant table"
                className="hero-image"
                width={1920}
                height={1080}
              />
              <div className="hero-overlay-card">
                <p className="eyebrow">Popular picks</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {serviceModes.map((mode) => (
                    <div key={mode} className="service-chip">
                      {mode}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="section-heading-wrap">
          <p className="eyebrow">Menu highlights</p>
          <h2 className="section-title">Comfort classics that regulars keep reordering.</h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featuredDishes.map((dish, index) => (
            <article key={dish.name} className="dish-card">
              <div className="dish-index">0{index + 1}</div>
              <h3 className="dish-title">{dish.name}</h3>
              <p className="dish-copy">{dish.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell border-y border-border/60">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-4">
            <p className="eyebrow">Why people come back</p>
            <h2 className="section-title max-w-md">
              Good for birthdays, group dinners, and quick satisfying service.
            </h2>
            <p className="max-w-md text-base leading-7 text-muted-foreground">
              Reviews consistently mention hot food, quick serving times, and a setup that works
              well for family outings and small events.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <blockquote key={review.author} className="review-card">
                <div className="review-stars" aria-label="Five star review excerpt">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="review-copy">“{review.text}”</p>
                <footer className="review-author">{review.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">Visit</p>
            <h2 className="section-title">Dinner plans, takeaway, or a celebration booking.</h2>
          </div>
          <a
            className="action-link"
            href="https://maps.google.com/?q=New+Little+China+Restaurant+Karachi"
            target="_blank"
            rel="noreferrer"
          >
            Get directions
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <article className="info-card">
            <div className="info-icon-wrap">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="info-title">Address</h3>
            <p className="info-copy">
              Najeeb Corner, 172/P Tariq Rd, Block 2 P.E.C.H.S., Karachi, Pakistan
            </p>
          </article>

          <article className="info-card">
            <div className="info-icon-wrap">
              <Clock3 className="h-5 w-5" />
            </div>
            <h3 className="info-title">Hours</h3>
            <p className="info-copy">Opens soon · 6:30 PM</p>
            <p className="info-subcopy">Reported spend: Rs 1,000–6,000 per person</p>
          </article>

          <article className="info-card">
            <div className="info-icon-wrap">
              <Phone className="h-5 w-5" />
            </div>
            <h3 className="info-title">Contact</h3>
            <a className="info-link" href="tel:+922134521001">
              +92 21 34521001
            </a>
            <a className="info-link" href="https://foodpanda.pk" target="_blank" rel="noreferrer">
              foodpanda.pk
            </a>
          </article>
        </div>
      </section>
    </main>
  );
}
