import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NathrMenu } from "@/components/site/NathrMenu";
import { Sprig } from "@/components/site/Reveal";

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

function MenuPage() {
  const { lang = "ar" } = Route.useSearch();
  const ar = lang === "ar";
  return (
    <main dir={ar ? "rtl" : "ltr"} lang={lang} className={`min-h-screen bg-background ${ar ? "font-arabic-sans" : "font-sans"}`}>
      <header className="border-b border-primary/15">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6">
          <Button asChild variant="ghost" className="text-primary"><Link to="/" search={{ lang }}><ArrowLeft className="rtl:rotate-180" />{ar ? "الرئيسية" : "Back to Nathr"}</Link></Button>
          <Link to="/" search={{ lang }} className="font-display text-3xl font-bold text-primary">{ar ? "نثر" : "Nathr"}</Link>
          <Button asChild variant="outline" className="rounded-full border-primary/25 text-primary"><Link to="/menu" search={{ lang: ar ? "en" : "ar" }} aria-label={ar ? "Switch to English" : "التبديل إلى العربية"}>{ar ? "EN" : "عربي"}</Link></Button>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-14 md:pt-20">
        <div className="text-center text-primary">
          <Sprig className="mx-auto size-10" />
          <p className="mt-4 text-sm">{ar ? "قائمتنا" : "Our menu"}</p>
          <h1 className={`mt-3 text-5xl font-bold md:text-6xl ${ar ? "font-arabic" : "font-display"}`}>{ar ? "شاي وأكثر" : "Tea and more"}</h1>
        </div>
        <NathrMenu lang={lang} />
      </div>
      <footer className="border-t border-primary/15 px-6 py-8 text-center text-sm text-muted-foreground">{ar ? "نثر · الفناتير، الجبيل الصناعية" : "Nathr · Al Fanateer, Jubail Industrial City"}</footer>
    </main>
  );
}