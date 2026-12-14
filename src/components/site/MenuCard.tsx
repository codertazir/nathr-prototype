import type { MenuItem, MenuLanguage } from '@/data/menu';
import tea from '@/assets/menu-tea.asset.json';
import karak from '@/assets/menu-karak.asset.json';
import hibiscus from '@/assets/menu-hibiscus.asset.json';
import matcha from '@/assets/menu-matcha.asset.json';
import coffee from '@/assets/menu-coffee.asset.json';
import modawar from '@/assets/menu-modawar.asset.json';
import pie from '@/assets/menu-pie.asset.json';
import pizza from '@/assets/menu-pizza.asset.json';
import samosa from '@/assets/menu-samosa.asset.json';
import chapati from '@/assets/menu-chapati.asset.json';
import box from '@/assets/menu-box.asset.json';
import nuts from '@/assets/menu-nuts.asset.json';

const photos: Record<string, { url: string }> = { hot: tea, 'hot-2': karak, cold: hibiscus, 'cold-1': matcha, coffee, modawar, pies: pie, pizza, bakery: samosa, chapati, box, nuts };
export function MenuCard({ item, lang }: { item: MenuItem; lang: MenuLanguage }) {
  const photo = photos[item.id] ?? photos[item.id.split('-')[0] ?? ''] ?? tea;
  return <article className="menu-card grid grid-cols-[80px_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-primary/5 bg-card p-4 text-card-foreground sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:gap-5 sm:p-5">
    <img src={photo.url} alt={item.name[lang]} loading="lazy" width={368} height={368} className="aspect-square w-full rounded-2xl object-cover" />
    <div className="min-w-0"><h4 className="text-base font-semibold sm:text-lg">{item.name[lang]}</h4><p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description[lang]}</p>{item.calories !== undefined && <p className="mt-2 text-xs text-muted-foreground">{item.calories} {lang === 'ar' ? 'سعرة حرارية' : 'Calories'}</p>}</div>
    <p className="col-start-2 text-lg font-bold tabular-nums text-primary sm:col-start-auto sm:whitespace-nowrap">{item.price} <span className="text-xs font-medium">{lang === 'ar' ? 'ر.س' : 'SAR'}</span></p>
  </article>;
}
