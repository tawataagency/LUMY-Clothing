export type CategoryId =
  | 'all'
  | 'joggers'
  | 'dors'
  | 'knitwear'
  | 'scarves'
  | 'bags';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های زنانه و دخترانه در فروشگاه لومی',
  },
  {
    id: 'joggers',
    title: 'شلوار جاگر',
    shortTitle: 'جاگر',
    description: 'شلوارهای جاگر کمرکش، کارگو و راحت برای استایل کژوال و اسپرت',
  },
  {
    id: 'dors',
    title: 'دورس و هودی',
    shortTitle: 'دورس',
    description: 'دورس‌های نخ‌پنبه اورسایز، یقه گرد و زیپ‌دار با تن‌خور مینیمال',
  },
  {
    id: 'knitwear',
    title: 'لباس بافت',
    shortTitle: 'بافت',
    description: 'پلیورها و کاردیگان‌های بافت فصلی در رنگ‌های خنثی و گرم',
  },
  {
    id: 'scarves',
    title: 'بیگ اسکارف',
    shortTitle: 'اسکارف',
    description: 'بیگ اسکارف‌های چهارخانه و بافت‌دار برای تکمیل استایل پاییزه و زمستانه',
  },
  {
    id: 'bags',
    title: 'کیف و اکسسوری',
    shortTitle: 'کیف',
    description: 'کیف‌های کراس‌بادی، دوشی و توت‌بگ‌های کاربردی برای ست‌های روزانه',
  },
];
