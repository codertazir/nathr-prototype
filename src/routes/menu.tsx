import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { menuCategories } from "@/data/menu";
import { useActiveSection } from "@/components/site/SectionNav";
import { Button } from "@/components/ui/button";
import { NathrMenu } from "@/components/site/NathrMenu";
import { Sprig } from "@/components/site/Reveal";
import { Logo, MAPS_URL, MenuToggle, MobileMenu, mobileLink, useLanguageSwitch } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): { lang?: "ar" | "en" } => search['lang'] === 'en' ? { lang: 'en' } : {},
  head: () => ({ meta: [
    { title: "قائمة نثر | Nathr Menu" },
    { name: "description", content: "Explore Nathr’s full menu of tea, coffee and freshly baked pastries in Al Fanateer, with prices in Saudi riyals." },
    { property: "og:title", content: "قائمة نثر | Nathr Menu" },
    { property: "og:description", content: "Tea, coffee, pies and pastries — discover the full Nathr menu." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: MenuPage,
});

const categoryIds = menuCategories.map(category => `category-${category.id}`);

function MenuPage() {
  const { lang = "ar" } = Route.useSearch();
  const ar = lang === "ar";
  const [navOpen, setNavOpen] = useState(false);
  const navigate = Route.useNavigate();
  const { fading, switchTo } = useLanguageSwitch(next => { void navigate({ to: ".", search: { lang: next }, resetScroll: false }); });
  const directions = ar ? "الاتجاهات" : "Directions";
  const active = useActiveSection(categoryIds, 220);
  const tabsRef = useRef<HTMLDivElement>(null);
  const current = active || categoryIds[0];
  useEffect(() => {
    const box = tabsRef.current;
    const tab = box?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!box || !tab) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [current, lang]);
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = ar ? "rtl" : "ltr"; }, [lang, ar]);
  return (
    <main dir={ar ? "rtl" : "ltr"} lang={lang} className={`lang-fade min-h-screen bg-background ${fading ? "is-fading" : ""} ${ar ? "font-arabic-sans" : "font-sans"}`}>
      <header className="sticky top-0 z-50 border-b border-primary/15 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
          <Link to="/" search={{ lang }} aria-label="Nathr"><Logo /></Link>
          <nav aria-label={ar ? "التنقل الرئيسي" : "Main navigation"} className="hidden items-center gap-8 text-sm text-primary md:flex">
            <Link to="/" search={{ lang }} hash="story" className="link-line pb-1">{ar ? "حكايتنا" : "Our Story"}</Link>
            <Link to="/menu" search={{ lang }} aria-current="page" className="link-line nav-active pb-1">{ar ? "قائمتنا" : "Menu"}</Link>
            <Link to="/" search={{ lang }} hash="experience" className="link-line pb-1">{ar ? "التجربة" : "Experience"}</Link>
            <Link to="/" search={{ lang }} hash="visit" className="link-line pb-1">{ar ? "زورونا" : "Visit"}</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-full border-primary/25 bg-transparent text-primary hover:bg-primary/10 hover:text-primary" aria-label={ar ? "Switch to English" : "التبديل إلى العربية"} onClick={() => switchTo(ar ? "en" : "ar")}>{ar ? "EN" : "عربي"}</Button>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition duration-300 hover:-translate-y-0.5 hover:shadow-lg md:inline-block">{directions}</a>
            <MenuToggle open={navOpen} onToggle={() => setNavOpen(!navOpen)} label={ar ? "القائمة" : "Navigation menu"} />
          </div>
        </div>
        {navOpen && <MobileMenu label={ar ? "التنقل" : "Navigation"} directions={directions}><Link to="/" search={{ lang }} hash="story" className={mobileLink(false)}>{ar ? "حكايتنا" : "Our Story"}</Link><Link to="/menu" search={{ lang }} aria-current="page" className={mobileLink(true)} onClick={() => setNavOpen(false)}>{ar ? "قائمتنا" : "Menu"}</Link><Link to="/" search={{ lang }} hash="experience" className={mobileLink(false)}>{ar ? "التجربة" : "Experience"}</Link><Link to="/" search={{ lang }} hash="visit" className={mobileLink(false)}>{ar ? "زورونا" : "Visit"}</Link></MobileMenu>}
      </header>
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-14 md:pt-20">
        <div className="text-center text-primary">
          <Sprig className="mx-auto size-10" />
          <p className="mt-4 text-sm">{ar ? "قائمتنا" : "Our menu"}</p>
          <h1 className={`mt-3 text-5xl font-bold md:text-6xl ${ar ? "font-arabic" : "font-display"}`}>{ar ? "شاي وأكثر" : "Tea and more"}</h1>
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">{ar ? "الصور للتوضيح" : "Illustrative images"}</p>
      </div>
      <nav aria-label={ar ? "أقسام القائمة" : "Menu categories"} className="sticky top-20 z-40 border-y border-primary/10 bg-background/95 backdrop-blur-md">
        <div ref={tabsRef} className="relative mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-4 [scrollbar-width:none]">{menuCategories.map(category => <a key={category.id} href={`#category-${category.id}`} aria-current={current === `category-${category.id}` ? "location" : undefined} className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors ${current === `category-${category.id}` ? "border-primary bg-primary text-primary-foreground" : "border-primary/15 text-primary hover:bg-secondary"}`}>{category.name[lang]}</a>)}</div>
      </nav>
      <div className="mx-auto max-w-7xl px-6 py-12"><NathrMenu lang={lang} /></div>
      <footer className="border-t border-primary/15 px-6 py-8 text-center text-sm text-muted-foreground">{ar ? "نثر · الفناتير، الجبيل الصناعية" : "Nathr · Al Fanateer, Jubail Industrial City"}</footer>
    </main>
  );
}