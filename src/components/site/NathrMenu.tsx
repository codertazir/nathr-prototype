import { menuCategories, type MenuLanguage } from "@/data/menu";
import { MenuCard } from "./MenuCard";

export function NathrMenu({ lang }: { lang: MenuLanguage }) {
  const ar = lang === "ar";
  return (
    <div className="space-y-14">
      {menuCategories.map((category) => (
        <section key={category.id} id={`category-${category.id}`} className="menu-category">
          <h3 className={`${ar ? "font-arabic" : "font-display"} mb-6 border-b border-primary/15 pb-4 text-3xl font-bold text-primary`}>{category.name[lang]}</h3>
          <div className="grid gap-4 lg:grid-cols-2">
            {category.items.map((item) => <MenuCard key={item.id} item={item} lang={lang} />)}
          </div>
        </section>
      ))}
    </div>
  );
}