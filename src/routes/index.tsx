import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import pastries from "@/assets/pastries.jpg";

const MAPS_URL = "https://maps.app.goo.gl/h8Dg6nfoZYkFLxpV8";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nather Tea & Pastry | شاي نثر" },
      { name: "description", content: "Fresh Saudi tea and handmade pastries in Al Jubail. Visit Nather for a warm cup and something sweet." },
      { property: "og:title", content: "Nather Tea & Pastry | شاي نثر" },
      { property: "og:description", content: "Fresh Saudi tea and handmade pastries in Al Jubail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const offerings = [
  { en: "Red Tea", ar: "شاي أحمر", text: "Brewed strong and served hot, the way it should be." },
  { en: "Mint & Herbal", ar: "شاي بالنعناع", text: "Fresh mint, habaq and fragrant blends." },
  { en: "Karak", ar: "كرك", text: "Creamy, spiced and slow-simmered." },
  { en: "Fresh Pastries", ar: "معجنات", text: "Baked daily, sweet and savoury." },
];

function Index() {
  return (
    <main>
      <section className="relative min-h-[90vh] overflow-hidden">
        <img src={hero} alt="Tea poured into glass cups beside fresh pastries" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-foreground/90 via-foreground/50 to-foreground/20" />
        <div className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col justify-end px-6 pb-20 text-primary-foreground">
          <p className="font-arabic text-5xl text-saffron md:text-7xl" dir="rtl" lang="ar">شاي نثر</p>
          <h1 className="mt-2 font-display text-5xl font-semibold md:text-8xl">Nather Tea &amp; Pastry</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/85">A warm cup, something freshly baked, and a place to sit for a while — in the heart of Al Jubail.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="rounded-md bg-saffron px-6 py-3 font-medium text-foreground transition hover:opacity-90">Get directions</a>
            <a href="#menu" className="rounded-md border border-primary-foreground/40 px-6 py-3 font-medium transition hover:bg-primary-foreground/10">What we serve</a>
          </div>
        </div>
      </section>

      <section id="menu" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Our menu</p>
        <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Poured with care</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((o) => (
            <div key={o.en} className="bg-card p-8">
              <p className="font-arabic text-2xl text-primary" dir="rtl" lang="ar">{o.ar}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{o.en}</h3>
              <p className="mt-3 text-muted-foreground">{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
          <img src={pastries} alt="Assorted fresh pastries with a glass of tea" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover shadow-xl" />
          <div>
            <h2 className="font-display text-4xl font-semibold md:text-5xl">Tea is better shared</h2>
            <p className="mt-5 text-lg text-muted-foreground">At Nather, tea is a ritual of hospitality. Stop by on your way to work, meet friends in the evening, or take a box of pastries home to the family.</p>
            <p className="mt-6 font-arabic text-2xl text-primary" dir="rtl" lang="ar">حيّاكم الله</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 text-center">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">Come visit us</h2>
        <p className="mt-4 text-lg text-muted-foreground">Al Jubail, Eastern Province, Saudi Arabia</p>
        <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-md bg-primary px-8 py-3 font-medium text-primary-foreground transition hover:opacity-90">Open in Google Maps</a>
      </section>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Nather Tea &amp; Pastry · شاي نثر
      </footer>
    </main>
  );
}
