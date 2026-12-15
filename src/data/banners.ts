import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/lumy_hero_editorial_1797336724794.jpg';
import dorsSweatshirtImg from '../assets/images/lumy_dors_sweatshirt_1797336725117.jpg';
import joggerPantsImg from '../assets/images/lumy_jogger_pants_1797336735578.jpg';
import knitwearSweaterImg from '../assets/images/lumy_knitwear_sweater_1797336724675.jpg';
import bigScarfImg from '../assets/images/lumy_big_scarf_1797336724923.jpg';
import crossbodyBagImg from '../assets/images/lumy_crossbody_bag_1797336725855.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleLineCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lookbook',
    eyebrow: 'کالکشن پاییز و زمستان لومی',
    title: 'استایل کژوال و مینیمال به سبک تو',
    subtitle:
      'ست‌های هماهنگ دورس، شلوار جاگر و بیگ اسکارف با برش‌های راحت و رنگ‌های گرم فصلی — LUMY Clothing',
    ctaLabel: 'مشاهده دورس Verona',
    targetProductId: 'lumy-dors-verona',
    image: heroEditorialImg,
    gradientBg: 'from-[#3b010f] via-[#530215] to-[#68091f]',
  },
  {
    id: 'slide-dors',
    eyebrow: 'منتخب پوشاک روزمره',
    title: 'دورس‌های اورسایز نخ‌پنبه',
    subtitle:
      'رنگ زرشکی عمیق و کرم شیری با تن‌خور رها، سرشانه افتاده و بافت لطیف مناسب ست‌های اسپرت و شهری',
    ctaLabel: 'بررسی دورس‌ها',
    targetCategory: 'dors',
    image: dorsSweatshirtImg,
    gradientBg: 'from-[#32010c] via-[#530215] to-[#6e0b22]',
  },
  {
    id: 'slide-accessories',
    eyebrow: 'جزئیات تکمیل‌کننده استایل',
    title: 'کیف‌های کراس‌بادی و بیگ اسکارف',
    subtitle:
      'اکسسوری‌های خاص و کاربردی برای ساختن ترکیب‌های متفاوت و هماهنگ با پوشاک کمد شما',
    ctaLabel: 'مشاهده کیف Sofia',
    targetProductId: 'lumy-bag-sofia',
    image: crossbodyBagImg,
    gradientBg: 'from-[#3b010f] via-[#530215] to-[#460414]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-joggers',
    tag: 'راحتی و فرم اسپرت',
    title: 'شلوار جاگر و کارگو',
    subtitle: 'کمرکش خوش‌فرم و رنگ‌های خنثی',
    categoryId: 'joggers',
    image: joggerPantsImg,
    surfaceGradient: 'from-[#530215] via-[#68091f] to-[#3b010f]',
  },
  {
    id: 'quad-dors',
    tag: 'استایل روزمره',
    title: 'دورس و هودی اورسایز',
    subtitle: 'برش‌های رها و مینیمال',
    categoryId: 'dors',
    image: dorsSweatshirtImg,
    surfaceGradient: 'from-[#3b010f] via-[#530215] to-[#740d25]',
  },
  {
    id: 'quad-knit',
    tag: 'ترند فصلی',
    title: 'پلیور و کاردیگان بافت',
    subtitle: 'لطافت و گرمای دلپذیر',
    categoryId: 'knitwear',
    image: knitwearSweaterImg,
    surfaceGradient: 'from-[#470314] via-[#5c081c] to-[#34010c]',
  },
  {
    id: 'quad-scarf',
    tag: 'تکمیل استایل',
    title: 'بیگ اسکارف و کیف',
    subtitle: 'ترکیب‌های خاص و قابل ست',
    categoryId: 'scarves',
    image: bigScarfImg,
    surfaceGradient: 'from-[#530215] via-[#410210] to-[#68091f]',
  },
];

export const PARTNER_BRANDS_ROW_1: StyleLineCard[] = [
  { id: 'st-casual', name: 'Casual Edit', subtitle: 'استایل راحت و روزمره' },
  { id: 'st-minimal', name: 'Minimal Line', subtitle: 'سادگی و برش‌های تمیز' },
  { id: 'st-sporty', name: 'Sporty Chic', subtitle: 'جاگر و دورس اسپرت' },
  { id: 'st-knit', name: 'Cozy Knitwear', subtitle: 'بافت‌های گرم فصلی' },
  { id: 'st-scarves', name: 'Big Scarves', subtitle: 'بیگ اسکارف‌های ترند' },
  { id: 'st-bags', name: 'Everyday Bags', subtitle: 'کیف دوشی و توت‌بگ' },
];

export const PARTNER_BRANDS_ROW_2: StyleLineCard[] = [
  { id: 'st-mix', name: 'Mix & Match', subtitle: 'قابلیت ست‌پذیری بالا' },
  { id: 'st-oversize', name: 'Oversize Fit', subtitle: 'قواره‌های رها و مدرن' },
  { id: 'st-neutral', name: 'Neutral Palette', subtitle: 'رنگ‌های شنی، کرم و موکا' },
  { id: 'st-wine', name: 'Burgundy Mood', subtitle: 'طیف زرشکی امضای لومی' },
  { id: 'st-campus', name: 'Campus Style', subtitle: 'مناسب دانشگاه و شهر' },
  { id: 'st-layer', name: 'Soft Layering', subtitle: 'لایه‌چینی هوشمند پاییزه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-knitwear',
    title: 'کالکشن بافت و دورس فصلی',
    subtitle: 'پلیورهای راه‌راه، کاردیگان و دورس‌های نخ‌پنبه گرم',
    categoryId: 'knitwear',
    image: knitwearSweaterImg,
  },
  {
    id: 'spot-bags',
    title: 'کیف‌های مینیمال و بیگ اسکارف',
    subtitle: 'اکسسوری‌های خاص برای ساختن یک استایل متمایز',
    categoryId: 'bags',
    image: crossbodyBagImg,
  },
];
