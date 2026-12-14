import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Pause, Play, MapPin, Clock, ArrowUpRight, Instagram, ArrowRight, ArrowDown } from "lucide-react";
import { Reveal, Waves, Sprig } from "@/components/site/Reveal";
import { menuCategories } from "@/data/menu";
import { MenuCard } from "@/components/site/MenuCard";
import { useActiveSection } from "@/components/site/SectionNav";
import hero from "@/assets/hero.jpg";
import pour from "@/assets/pour.jpg";
import pastries from "@/assets/pastries.jpg";
import gathering from "@/assets/gathering.jpg";
import leaves from "@/assets/leaves.jpg";

const MAPS_URL = "https://maps.app.goo.gl/h8Dg6nfoZYkFLxpV8";
const IG_URL = "https://www.instagram.com/nthr.sa";
const MAP_EMBED = "https://www.google.com/maps?q=27.1365625,49.5670625&z=16&output=embed";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: "ar" | "en" } => search['lang'] === 'en' ? { lang: 'en' } : {},
  head: () => ({
    meta: [
      { title: "نثر | Nathr — الجبيل الصناعية" },
      { name: "description", content: "شاي نثر — هنا تُروى الحكايات وتُصنع اللحظات. شاي ومعجنات طازجة في الفناتير، الجبيل الصناعية." },
      { property: "og:title", content: "نثر | Nathr" },
      { property: "og:description", content: "Tea and more in Al Fanateer, Jubail Industrial City. Here stories are told and moments are made." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "ar" | "en";

const t = {
  ar: {
    nav: ["حكايتنا", "قائمتنا", "التجربة", "زورونا"],
    directions: "الاتجاهات",
    eyebrow: "الجبيل الصناعية — الفناتير",
    title1: "هنا تُروى الحكايات",
    title2: "وتُصنع اللحظات",
    sub: "شاي وأكثر… كوب دافئ، معجنات طازجة، ومكان يجمعك بمن تحب على مهل.",
    cta1: "اكتشف القائمة",
    cta2: "زورونا اليوم",
    storyEyebrow: "حكايتنا",
    storyTitle: "على مهل تمشي حكاية هالمساء",
    storyBody: "وُلد نثر من حب بسيط: كوب شاي يُصنع بعناية، ولحظة تُعاش بلا عجلة. على شاطئ الفناتير، نقدّم الشاي كما يليق به — كرمًا وضيافة — ونترك للحكايات أن تكتمل بكم.",
    storyQuote: "وشاي نثر يروي تفاصيل الهنا",
    stats: [["١٠٠٪", "أوراق مختارة"], ["يوميًا", "معجنات طازجة"], ["الفناتير", "على البحر"]],
    menuEyebrow: "قائمتنا",
    menuTitle: "شاي وأكثر",
    expEyebrow: "التجربة",
    expTitle: "لحظات تستحق أن تُروى",
    exp: [["ضيافة أصيلة", "كل كوب يُقدّم كأنك ضيفنا في البيت."], ["جلسات مريحة", "أجواء هادئة للقاء الأصحاب والعائلة."], ["على البحر", "نسمة الفناتير ترافق كل رشفة."]],
    visitEyebrow: "زورونا",
    visitTitle: "نحن بانتظاركم",
    address: "الفناتير، الجبيل الصناعية، المنطقة الشرقية",
    hoursLabel: "أوقات العمل",
    hours: "يوميًا · ٥ صباحًا – ٢:٣٠ صباحًا (اليوم التالي)",
    openMaps: "افتح في خرائط جوجل",
    follow: "تابعونا على إنستغرام",
    footer: "جميع الحقوق محفوظة",
  },
  en: {
    nav: ["Our Story", "Menu", "Experience", "Visit"],
    directions: "Directions",
    eyebrow: "Al Fanateer — Jubail Industrial City",
    title1: "Where stories are told",
    title2: "and moments are made",
    sub: "Tea and more… a warm cup, fresh pastries, and an unhurried place to share with the people you love.",
    cta1: "Explore the menu",
    cta2: "Visit us today",
    storyEyebrow: "Our Story",
    storyTitle: "An evening story, told slowly",
    storyBody: "Nathr was born from a simple love: a cup of tea made with care, and a moment lived without rushing. By the Fanateer shore, we serve tea the way it deserves — with generosity and hospitality — and let your stories complete ours.",
    storyQuote: "And Nathr tea tells the details of joy",
    stats: [["100%", "Selected leaves"], ["Daily", "Fresh pastries"], ["Fanateer", "By the sea"]],
    menuEyebrow: "Menu",
    menuTitle: "Tea and more",
    expEyebrow: "Experience",
    expTitle: "Moments worth telling",
    exp: [["True hospitality", "Every cup served as if you were a guest in our home."], ["Comfortable seating", "A calm setting for friends and family."], ["By the sea", "The Fanateer breeze in every sip."]],
    visitEyebrow: "Visit",
    visitTitle: "We're waiting for you",
    address: "Al Fanateer, Jubail Industrial City, Eastern Province",
    hoursLabel: "Opening hours",
    hours: "Every day · 5 am – 2:30 am (next morning)",
    openMaps: "Open in Google Maps",
    follow: "Follow us on Instagram",
    footer: "All rights reserved",
  },
} as const;

const ids = ["story", "menu", "experience", "visit"];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${light ? "text-primary-foreground" : "text-primary"}`} dir="ltr">
      <span className="font-arabic text-3xl font-bold">نَثر</span>
      <span className="font-display text-xs font-semibold tracking-[0.2em] -mt-1">NATHR</span>
    </span>
  );
}

function Index() {
  const search = Route.useSearch();
  const [lang, setLang] = useState<Lang>(search.lang ?? "ar");
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(ids);
  const [menuOpen, setMenuOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const c = t[lang];
  const ar = lang === "ar";
  const heading = ar ? "font-arabic" : "font-display";
  const body = ar ? "font-arabic-sans" : "font-sans";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = ar ? "rtl" : "ltr";
  }, [lang, ar]);

  return (
    <div dir={ar ? "rtl" : "ltr"} className={`${body} overflow-x-hidden ${motionPaused ? "motion-paused" : ""}`}>
      {/* Header */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/85 py-3 shadow-sm backdrop-blur-md" : "py-6"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6">
          <a href="#top" aria-label="Nathr"><Logo light={!scrolled} /></a>
          <nav className={`hidden items-center gap-8 text-sm md:flex ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
            {c.nav.map((n, i) => <a key={n} href={`#${ids[i]}`} aria-current={activeSection === ids[i] ? "location" : undefined} className={`link-line pb-1 ${activeSection === ids[i] ? "nav-active" : ""}`}>{n}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" aria-label={ar ? "Switch to English" : "التبديل إلى العربية"} onClick={() => setLang(ar ? "en" : "ar")} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition hover:scale-105 ${scrolled ? "border-border" : "border-primary-foreground/40 text-primary-foreground"}`}>
              {ar ? "EN" : "عربي"}
            </Button>
            <Button variant="ghost" size="icon" aria-label={ar ? "القائمة" : "Navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>{menuOpen ? <X /> : <Menu />}</Button>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">{c.directions}</a>
          </div>
        </div>
        {menuOpen && <nav className="mx-6 mt-4 flex flex-col gap-5 rounded-lg bg-background p-6 text-foreground shadow-lg md:hidden">{c.nav.map((n, i) => <a key={n} href={`#${ids[i]}`} aria-current={activeSection === ids[i] ? "location" : undefined} className={activeSection === ids[i] ? "underline underline-offset-8" : ""} onClick={() => setMenuOpen(false)}>{n}</a>)}</nav>}
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-[90svh] items-center overflow-hidden bg-wine">
        <img src={hero} alt="" fetchPriority="high" className="animate-slow-zoom absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-linear-to-b from-wine/70 via-wine/40 to-wine/90" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-32 pt-32 text-center text-primary-foreground">
          <p className="animate-fade-up text-sm tracking-[0.25em] text-saffron" style={{ animationDelay: "200ms" }}>{c.eyebrow}</p>
          <h1 className={`${heading} animate-fade-up mt-6 text-6xl font-bold md:text-8xl`}>{ar ? "نثر" : "Nathr"}</h1>
          <div className={`${heading} hero-tagline mt-5 text-2xl leading-relaxed md:text-3xl`}>
            <span className="animate-fade-up block" style={{ animationDelay: "400ms" }}>{c.title1}</span>
            <span className="animate-fade-up block text-saffron" style={{ animationDelay: "650ms" }}>{c.title2}</span>
          </div>
          <p className="animate-fade-up mx-auto mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/80" style={{ animationDelay: "900ms" }}>{c.sub}</p>
          <div className="animate-fade-up mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: "1100ms" }}>
            <Button asChild size="lg" className="h-auto rounded-full bg-cream px-8 py-3.5 text-primary hover:bg-cream/90"><a href="#menu">{c.cta1}</a></Button>
            <a href="#visit" className="rounded-full border border-primary-foreground/40 px-8 py-3.5 font-medium transition duration-300 hover:bg-primary-foreground/10">{c.cta2}</a>
          </div>
        </div>
        <Waves className="absolute inset-x-0 bottom-0 h-28" />
        <a href="#story" className="animate-fade-up absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-widest text-accent-foreground" style={{ animationDelay: "1400ms" }}><span>{ar ? "اكتشف المزيد" : "Scroll to discover"}</span><ArrowDown className="animate-float size-4" /></a>
      </section>

      {/* Story */}
      <section id="story" className="relative bg-sea py-28 text-accent-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm tracking-[0.25em] text-saffron">{c.storyEyebrow}</p>
            <h2 className={`${heading} mt-4 text-4xl font-bold leading-tight md:text-6xl`}>{c.storyTitle}</h2>
            <p className="mt-8 text-lg leading-relaxed text-accent-foreground/80">{c.storyBody}</p>
            <p className={`${heading} mt-8 text-2xl text-saffron`}>“{c.storyQuote}”</p>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-accent-foreground/20 pt-8">
              {c.stats.map(([a, b], i) => (
                <Reveal key={b} delay={i * 120}>
                  <p className={`${heading} text-3xl font-bold`}>{a}</p>
                  <p className="mt-1 text-sm text-accent-foreground/70">{b}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>
          <div className="relative grid grid-cols-2 gap-5">
            <Reveal delay={150} className="img-hover overflow-hidden rounded-t-full"><img src={pour} alt="Tea being poured" loading="lazy" className="aspect-[3/4] w-full object-cover" /></Reveal>
            <Reveal delay={300} className="img-hover mt-16 overflow-hidden rounded-b-full"><img src={leaves} alt="Fresh mint and tea leaves" loading="lazy" className="aspect-[3/4] w-full object-cover" /></Reveal>
            <Sprig className="animate-float absolute -bottom-6 start-1/2 h-16 w-16 -translate-x-1/2 text-saffron" />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-start">
            <div><p className="text-sm text-primary">{c.menuEyebrow}</p>
            <h2 className={`${heading} mt-3 text-4xl font-bold text-primary md:text-5xl`}>{c.menuTitle}</h2></div>

          </Reveal>
          <div className="relative mt-10">
            <div className="grid gap-4 md:grid-cols-2">{menuCategories.flatMap(category => category.items).filter(item => ["hot-0", "hot-2", "cold-1", "pizza-0", "pies-0", "box-0"].includes(item.id)).map(item => <MenuCard key={item.id} item={item} lang={lang} />)}</div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-background via-background/85 to-transparent" />
          </div>
          <div className="relative -mt-8 flex justify-center"><Button asChild size="lg" className="h-auto rounded-full px-8 py-4"><Link to="/menu" search={{ lang }}>{c.cta1}<ArrowRight className="rtl:rotate-180" /></Link></Button></div>
          <p className="mt-3 text-center text-xs text-muted-foreground">{ar ? "الصور للتوضيح" : "Illustrative images"}</p>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-primary py-28 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="text-sm tracking-[0.25em] text-saffron">{c.expEyebrow}</p>
            <h2 className={`${heading} mt-3 max-w-2xl text-4xl font-bold md:text-6xl`}>{c.expTitle}</h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-5">
            <Reveal className="img-hover overflow-hidden rounded-2xl md:col-span-3"><img src={gathering} alt="Friends sharing tea and pastries" loading="lazy" className="h-full max-h-[520px] w-full object-cover" /></Reveal>
            <Reveal delay={150} className="img-hover overflow-hidden rounded-2xl md:col-span-2"><img src={pastries} alt="Fresh pastries" loading="lazy" className="h-full max-h-[520px] w-full object-cover" /></Reveal>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {c.exp.map(([h, d], i) => (
              <Reveal key={h} delay={i * 120} className="border-t border-primary-foreground/20 pt-6">
                <p className="text-saffron">0{i + 1}</p>
                <h3 className={`${heading} mt-2 text-2xl font-bold`}>{h}</h3>
                <p className="mt-2 text-primary-foreground/75">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal className="py-2">
            <p className="text-sm tracking-[0.25em] text-primary">{c.visitEyebrow}</p>
            <h2 className={`${heading} mt-3 text-4xl font-bold text-primary md:text-6xl`}>{c.visitTitle}</h2>
            <dl className="mt-8 divide-y divide-primary/15 border-y border-primary/15">
              <div className="flex gap-4 py-6"><MapPin className="mt-1 size-5 shrink-0 text-primary" /><div><dt className="mb-2 text-xs text-muted-foreground">{ar ? "موقعنا" : "Find us"}</dt><dd className="text-lg font-medium leading-relaxed">{c.address}</dd></div></div>
              <div className="flex gap-4 py-6"><Clock className="mt-1 size-5 shrink-0 text-primary" /><div><dt className="mb-2 text-xs text-muted-foreground">{c.hoursLabel}</dt><dd className="text-base leading-relaxed">{c.hours}</dd></div></div>
            </dl>
            <div className="mt-8 flex flex-col items-start gap-4">
              <Button asChild size="lg" className="h-auto max-w-full whitespace-normal rounded-full px-6 py-3.5"><a href={MAPS_URL} target="_blank" rel="noreferrer">{c.openMaps}<ArrowUpRight /></a></Button>
              <Button asChild variant="link" className="relative left-2 h-auto max-w-full whitespace-normal p-0"><a href={IG_URL} target="_blank" rel="noreferrer"><Instagram />{c.follow}</a></Button>
            </div>
          </Reveal>
          <Reveal delay={200} className="relative min-h-[360px] overflow-hidden rounded-lg border border-primary/15 bg-muted lg:min-h-[460px]">
            <iframe title="Nathr location" src={MAP_EMBED} loading="lazy" className="absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <Button variant="secondary" size="icon" className="fixed bottom-5 end-5 z-50 rounded-full shadow-lg" title={motionPaused ? "Resume animations" : "Pause animations"} aria-label={motionPaused ? (ar ? "تشغيل الحركة" : "Resume animations") : (ar ? "إيقاف الحركة" : "Pause animations")} aria-pressed={motionPaused} onClick={() => setMotionPaused(!motionPaused)}>{motionPaused ? <Play /> : <Pause />}</Button>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-wine pt-20 text-primary-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 pb-36 text-center">
          <Logo light />
          <p className={`${heading} text-xl text-primary-foreground/80`}>{c.title1} … {c.title2}</p>
          <a href={IG_URL} target="_blank" rel="noreferrer" className="link-line text-saffron">@nthr.sa</a>
          <p className="text-xs text-primary-foreground/50">© {new Date().getFullYear()} شاي نثر · Nathr — {c.footer}</p>
        </div>
        <Waves className="absolute inset-x-0 bottom-0 h-24" />
      </footer>
    </div>
  );
}
