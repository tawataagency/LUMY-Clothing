import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'layers'
  | 'wind'
  | 'bag'
  | 'heart'
  | 'sun'
  | 'tag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-dors',
    title: 'دورس اورسایز',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-dors-1',
        headline: 'دورس مدل Verona با رنگ شاخص لومی',
        caption: 'فرم رها و راحت برای ست‌های روزمره همراه با شلوار جاگر و کتانی سفید.',
        accentLabel: 'کالکشن دورس',
        targetProductId: 'lumy-dors-verona',
        gradientClass: 'from-[#3b010f] via-[#530215] to-[#68091f]',
      },
      {
        id: 'st-dors-2',
        headline: 'تنوع رنگ زرشکی، کرم و ذغالی',
        caption: 'انتخاب سریع سایز S/M و L/XL در صفحه هر محصول با نمایش شفاف موجودی نمونه.',
        accentLabel: 'انتخاب استایل',
        targetProductId: 'lumy-dors-verona',
        gradientClass: 'from-[#530215] via-[#68091f] to-[#32010c]',
      },
    ],
  },
  {
    id: 'story-joggers',
    title: 'شلوار جاگر',
    icon: 'sparkles',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-jog-1',
        headline: 'راحتی و فرم مرتب با جاگر Oslo',
        caption: 'پارچه نخ‌پنبه با کش‌پهن کمر و مچ فیت، مناسب استایل اسپرت و کژوال.',
        accentLabel: 'جاگر روزمره',
        targetProductId: 'lumy-jogger-oslo',
        gradientClass: 'from-[#3b010f] via-[#530215] to-[#2e0510]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'لباس بافت',
    icon: 'layers',
    slides: [
      {
        id: 'st-knit-1',
        headline: 'پلیور بافت راه‌راه Milano',
        caption: 'گرمای دلپذیر در رنگ‌های کرم و موکا برای ترکیب‌های پاییزی و زمستانی.',
        accentLabel: 'بافت فصلی',
        targetProductId: 'lumy-knit-milano',
        gradientClass: 'from-[#470314] via-[#530215] to-[#32010c]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'بیگ اسکارف',
    icon: 'wind',
    badge: 'ترند',
    slides: [
      {
        id: 'st-scarf-1',
        headline: 'بیگ اسکارف Aura با ریشه‌های ظریف',
        caption: 'یک تغییر ساده برای جلوه‌دادن به مانتو، پالتو یا دورس‌های تک‌رنگ.',
        accentLabel: 'اکسسوری فصل',
        targetProductId: 'lumy-scarf-aura',
        gradientClass: 'from-[#530215] via-[#6e0b22] to-[#3b010f]',
      },
    ],
  },
  {
    id: 'story-bags',
    title: 'کیف مینیمال',
    icon: 'bag',
    slides: [
      {
        id: 'st-bag-1',
        headline: 'کیف کراس‌بادی Sofia با قفل برنجی',
        caption: 'طراحی ساختاریافته با بند قابل تنظیم برای استفاده روزانه و قرارهای دوستانه.',
        accentLabel: 'اکسسوری و کیف',
        targetProductId: 'lumy-bag-sofia',
        gradientClass: 'from-[#32010c] via-[#530215] to-[#68091f]',
      },
    ],
  },
  {
    id: 'story-cargo',
    title: 'کارگو اسپرت',
    icon: 'tag',
    slides: [
      {
        id: 'st-cargo-1',
        headline: 'جاگر کارگو شش‌جیب Street',
        caption: 'فرم مدرن و کاربردی برای طرفداران استایل‌های خیابانی و راحت.',
        accentLabel: 'استایل اسپرت',
        targetProductId: 'lumy-jogger-cargo',
        gradientClass: 'from-[#3b010f] via-[#5c081c] to-[#2b010b]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'کاردیگان',
    icon: 'sun',
    slides: [
      {
        id: 'st-card-1',
        headline: 'کاردیگان دکمه‌دار Lino',
        caption: 'انتخابی ظریف و دخترانه برای ست شدن روی تیشرت یا شومیز ساده.',
        accentLabel: 'استایل کژوال',
        targetProductId: 'lumy-knit-cardigan',
        gradientClass: 'from-[#490415] via-[#530215] to-[#34010c]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'توت‌بگ لومی',
    icon: 'heart',
    slides: [
      {
        id: 'st-tote-1',
        headline: 'توت‌بگ جادار Atelier',
        caption: 'همراه همیشگی دانشگاه، محل کار و پیاده‌روی با جزئیات چرمی زرشکی.',
        accentLabel: 'ست روزانه',
        targetProductId: 'lumy-bag-atelier',
        gradientClass: 'from-[#530215] via-[#68091f] to-[#3b010f]',
      },
    ],
  },
];
