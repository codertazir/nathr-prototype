import { menuCategories, menuCurrency, type MenuLanguage } from "@/data/menu";
import { Reveal } from "./Reveal";

export function NathrMenu({ lang }: { lang: MenuLanguage }) {
  const ar = lang === "ar";
  return (
    <div className="mt-16 grid items-start gap-x-16 gap-y-14 md:grid-cols-2">
      {menuCategories.map((category, index) => (
        <Reveal key={category.id} delay={(index % 2) * 100}>
          <h3 className={`${ar ? "font-arabic" : "font-display"} border-b border-primary/25 pb-4 text-3xl font-bold text-primary`}>
            {category.name[lang]}
          </h3>
          <ul className="divide-y divide-primary/10">
            {category.items.map((item) => (
              <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-5 py-5">
                <div className="min-w-0">
                  <h4 className="text-lg font-semibold">{item.name[lang]}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description[lang]}</p>
                  {item.calories !== undefined && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {item.calories} {ar ? "سعرة حرارية" : "Calories"}
                    </p>
                  )}
                </div>
                <p className="shrink-0 pt-0.5 text-lg font-semibold tabular-nums text-primary">
                  {item.price} <span className="text-xs font-medium">{ar ? "ر.س" : menuCurrency}</span>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}