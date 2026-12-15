import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/lumy_hero_editorial_1797336724794.jpg';
import joggerPantsImg from '../assets/images/lumy_jogger_pants_1797336735578.jpg';
import dorsSweatshirtImg from '../assets/images/lumy_dors_sweatshirt_1797336725117.jpg';
import knitwearSweaterImg from '../assets/images/lumy_knitwear_sweater_1797336724675.jpg';
import bigScarfImg from '../assets/images/lumy_big_scarf_1797336724923.jpg';
import crossbodyBagImg from '../assets/images/lumy_crossbody_bag_1797336725855.jpg';

import cargoJoggerSvg from '../assets/images/lumy_cargo_jogger.svg';
import hoodieZipSvg from '../assets/images/lumy_hoodie_zip.svg';
import knitCardiganSvg from '../assets/images/lumy_knit_cardigan.svg';
import toteBagSvg from '../assets/images/lumy_tote_bag.svg';
import plaidScarfSvg from '../assets/images/lumy_plaid_scarf.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'lumy-dors-verona',
    title: 'دورس اورسایز نخ‌پنبه لومی مدل Verona',
    englishModel: 'LUMY Verona Oversized Sweatshirt',
    brandName: 'LUMY Clothing',
    categoryId: 'dors',
    categoryLabel: 'دورس و هودی',
    image: dorsSweatshirtImg,
    gallery: [dorsSweatshirtImg, heroEditorialImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'دورس یقه گرد با قواره رها، سرشانه افتاده و بافت لطیف پنبه، مناسب ست شدن با شلوار جاگر و بیگ اسکارف.',
    fullDescription:
      'دورس مدل Verona با الهام از استایل مینیمال و کژوال روزمره طراحی شده تا در عین راحتی کامل، فرم مرتب و شیکی روی تن داشته باشد. این محصول به‌راحتی با شلوار جاگر، دامن میدی یا زیر پالتوهای فصلی ست می‌شود (مشخصات و قیمت نمونه هستند).',
    variants: [
      {
        id: 'verona-burgundy-sm',
        label: 'زرشکی وین · سایز S/M (۳۶ تا ۴۲)',
        colorName: 'زرشکی وین',
        colorHex: '#6b1022',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (سایز ۳۶ تا ۴۲)',
        price: 1280000,
        originalPrice: 1490000,
        stock: 9,
        image: dorsSweatshirtImg,
      },
      {
        id: 'verona-cream-sm',
        label: 'کرم شیری · سایز S/M (۳۶ تا ۴۲)',
        colorName: 'کرم شیری',
        colorHex: '#ede5dc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'S / M (سایز ۳۶ تا ۴۲)',
        price: 1280000,
        originalPrice: 1490000,
        stock: 6,
        image: heroEditorialImg,
      },
      {
        id: 'verona-burgundy-lxl',
        label: 'زرشکی وین · سایز L/XL (۴۲ تا ۴۶)',
        colorName: 'زرشکی وین',
        colorHex: '#6b1022',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L / XL (سایز ۴۲ تا ۴۶)',
        price: 1320000,
        stock: 0,
        image: dorsSweatshirtImg,
      },
      {
        id: 'verona-charcoal-lxl',
        label: 'ذغالی مات · سایز L/XL (۴۲ تا ۴۶)',
        colorName: 'ذغالی مات',
        colorHex: '#2c2628',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L / XL (سایز ۴۲ تا ۴۶)',
        price: 1320000,
        stock: 4,
        image: dorsSweatshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس نخ‌پنبه گرم‌بالا با بافت نرم و تنفس‌پذیر' },
      { label: 'قواره و تن‌خور', value: 'اورسایز رها با سرشانه افتاده و یقه گرد دبل' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و روزهای خنک بهاری' },
      { label: 'نگهداری و شست‌وشو', value: 'شست‌وشو با آب سرد و خشک‌کردن روی سطح صاف' },
      { label: 'پیشنهاد ست لومی', value: 'هماهنگ با شلوار جاگر اوت‌میل و بیگ اسکارف شنی' },
    ],
    faqs: [
      {
        question: 'فرم تن‌خور این دورس به چه شکل است؟',
        answer:
          'این مدل برش رها و راحت (Relaxed / Oversized) دارد؛ در جدول سایزبندی نمونه، سایز S/M برای اندام‌های ۳۶ تا ۴۲ آزاد و استاندارد است.',
      },
      {
        question: 'آیا داخل دورس کرک یا پرز دارد؟',
        answer:
          'در اطلاعات نمونه این کالا، پارچه نخ‌پنبه با سطح داخلی لطیف در نظر گرفته شده تا برای استفاده چندفصل مناسب باشد.',
      },
    ],
  },
  {
    id: 'lumy-jogger-oslo',
    title: 'شلوار جاگر راحت نخ‌پنبه لومی مدل Oslo',
    englishModel: 'LUMY Oslo Relaxed Jogger',
    brandName: 'LUMY Clothing',
    categoryId: 'joggers',
    categoryLabel: 'شلوار جاگر',
    image: joggerPantsImg,
    gallery: [joggerPantsImg, heroEditorialImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب',
    bestSellerRank: 2,
    shortDescription:
      'شلوار جاگر کمرکش با بند تنظیم، دو جیب کاربردی و کشباف ظریف مچ، ایده‌آل برای استایل اسپرت و روزمره.',
    fullDescription:
      'شلوار جاگر Oslo ترکیبی از راحتی شلوارهای اسپرت و ظاهر تمیز پوشاک مینیمال است. رنگ‌های خنثی و گرم این مدل به‌سادگی با انواع دورس، هودی و بافت ست می‌شوند (مشخصات نمونه هستند).',
    variants: [
      {
        id: 'oslo-oat-38',
        label: 'اوت‌میل بژ · سایز ۳۶-۳۸',
        colorName: 'اوت‌میل بژ',
        colorHex: '#d8cbb8',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۳۶-۳۸ (قد ۹۸ سانتی‌متر)',
        price: 1140000,
        originalPrice: 1320000,
        stock: 12,
        image: joggerPantsImg,
      },
      {
        id: 'oslo-oat-42',
        label: 'اوت‌میل بژ · سایز ۴۰-۴۲',
        colorName: 'اوت‌میل بژ',
        colorHex: '#d8cbb8',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۴۰-۴۲ (قد ۱۰۰ سانتی‌متر)',
        price: 1140000,
        originalPrice: 1320000,
        stock: 7,
        image: joggerPantsImg,
      },
      {
        id: 'oslo-mocha-40',
        label: 'موکا گرم · سایز ۴۰-۴۲',
        colorName: 'موکا گرم',
        colorHex: '#8c7362',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۴۰-۴۲ (قد ۱۰۰ سانتی‌متر)',
        price: 1180000,
        stock: 5,
        image: joggerPantsImg,
      },
    ],
    specs: [
      { label: 'نوع پارچه (نمونه)', value: 'دورس پنبه با الیاف کشی برای جلوگیری از زانو انداختن' },
      { label: 'فرم کمر', value: 'کش پهن راحت همراه با بند تنظیم هم‌رنگ' },
      { label: 'جزئیات پایین پاچه', value: 'کشباف نرم و منعطف روی مچ' },
      { label: 'جیب‌ها', value: 'دو جیب عمیق در طرفین' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب جاگر را انتخاب کنیم؟',
        answer:
          'به دلیل کشسان بودن کمر و فرم آزاد روی ران، می‌توانید بر اساس سایز استاندارد شلوار روزمره خود انتخاب کنید.',
      },
    ],
  },
  {
    id: 'lumy-knit-milano',
    title: 'پلیور بافت راه‌راه مینیمال لومی مدل Milano',
    englishModel: 'LUMY Milano Ribbed Knit',
    brandName: 'LUMY Clothing',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitwearSweaterImg,
    gallery: [knitwearSweaterImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پلیور بافت ریب با خطوط موکا و کرم عاجی، بافت لطیف و خوش‌فرم برای روزهای پاییز و زمستان.',
    fullDescription:
      'بافت Milano با راه‌راه‌های ظریف و ترکیب رنگ گرم، گزینه‌ای شیک برای استایل‌های لایه‌لایه (Layering) روی پیراهن یا کنار شلوارهای جین و جاگر است.',
    variants: [
      {
        id: 'milano-mocha-free',
        label: 'کرم و موکا · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'کرم و موکا',
        colorHex: '#b89b82',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'فری‌سایز استاندارد (۳۶ تا ۴۴)',
        price: 1450000,
        originalPrice: 1690000,
        stock: 8,
        image: knitwearSweaterImg,
      },
      {
        id: 'milano-ivory-free',
        label: 'شیری یکدست · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'شیری یکدست',
        colorHex: '#efe9e0',
        optionGroupLabel: 'سایز بافت',
        optionValue: 'فری‌سایز استاندارد (۳۶ تا ۴۴)',
        price: 1390000,
        stock: 5,
        image: knitwearSweaterImg,
      },
    ],
    specs: [
      { label: 'بافت (نمونه)', value: 'بافت ریب عمودی با ترکیب الیاف پنبه و اکریلیک نرم' },
      { label: 'یقه و آستین', value: 'یقه گرد ظریف با آستین رگلان راحت' },
      { label: 'روش نگهداری', value: 'شست‌وشوی دستی و عدم آویزان‌کردن هنگام خیس‌بودن' },
    ],
    faqs: [
      {
        question: 'آیا این بافت برای پوست‌های حساس ایجاد خارش می‌کند؟',
        answer: 'در طراحی نمونه این محصول از بافت لطیف و بدون پشم زبر استفاده شده است.',
      },
    ],
  },
  {
    id: 'lumy-scarf-aura',
    title: 'بیگ اسکارف بافت‌دار ریشه‌دار لومی مدل Aura',
    englishModel: 'LUMY Aura Big Scarf',
    brandName: 'LUMY Clothing',
    categoryId: 'scarves',
    categoryLabel: 'بیگ اسکارف',
    image: bigScarfImg,
    gallery: [bigScarfImg, heroEditorialImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 4,
    shortDescription:
      'بیگ اسکارف قواره بزرگ و نرم با بافت مخلوط زرشکی و شنی، قابل استفاده به‌عنوان شال گرم یا روی دوش.',
    fullDescription:
      'بیگ اسکارف Aura یکی از اکسسوری‌های کلیدی لومی برای تبدیل یک استایل ساده به ترکیبی چشم‌نواز و گرم است. ابعاد بزرگ آن امکان بستن به سبک‌های متنوع روی مانتو، پالتو و دورس را فراهم می‌کند.',
    variants: [
      {
        id: 'aura-burgundy',
        label: 'زرشکی شنی · ۱۹۰ × ۷۵ سانتی‌متر',
        colorName: 'زرشکی شنی',
        colorHex: '#7a2433',
        optionGroupLabel: 'ابعاد شال',
        optionValue: '۱۹۰ × ۷۵ سانتی‌متر',
        price: 680000,
        originalPrice: 790000,
        stock: 15,
        image: bigScarfImg,
      },
      {
        id: 'aura-sand',
        label: 'شنی کاراملی · ۱۹۰ × ۷۵ سانتی‌متر',
        colorName: 'شنی کاراملی',
        colorHex: '#c5a485',
        optionGroupLabel: 'ابعاد شال',
        optionValue: '۱۹۰ × ۷۵ سانتی‌متر',
        price: 680000,
        stock: 9,
        image: bigScarfImg,
      },
    ],
    specs: [
      { label: 'ابعاد (نمونه)', value: '۱۹۰ × ۷۵ سانتی‌متر همراه با ریشه حاشیه' },
      { label: 'جنس و بافت', value: 'نرم، سبک و گرم با ایستایی زیبا روی شانه' },
      { label: 'سبک استایل', value: 'مناسب استایل کژوال، پاییزه و مینیمال' },
    ],
    faqs: [
      {
        question: 'آیا وزن بیگ اسکارف سنگین است؟',
        answer: 'خیر، بافت آن به‌گونه‌ای انتخاب شده که ضمن گرمای مناسب، روی گردن و شانه سبک و راحت باشد.',
      },
    ],
  },
  {
    id: 'lumy-bag-sofia',
    title: 'کیف کراس‌بادی مینیمال لومی مدل Sofia با قفل برنجی',
    englishModel: 'LUMY Sofia Crossbody Bag',
    brandName: 'LUMY Clothing',
    categoryId: 'bags',
    categoryLabel: 'کیف و اکسسوری',
    image: crossbodyBagImg,
    gallery: [crossbodyBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف دوشی و دستی ساختاریافته در رنگ زرشکی عمیق با قفل دایره‌ای مات و بند قابل تنظیم.',
    fullDescription:
      'کیف Sofia با خطوط هندسی تمیز و رنگ شاخص برند لومی، استایل روزمره و نیمه‌رسمی شما را به‌راحتی کامل می‌کند. بند بلند قابل جداشدن امکان استفاده به‌صورت کیف دستی یا کراس‌بادی را می‌دهد.',
    variants: [
      {
        id: 'sofia-wine',
        label: 'زرشکی تیره · تک‌سایز',
        colorName: 'زرشکی تیره',
        colorHex: '#5e1220',
        optionGroupLabel: 'نحوه حمل',
        optionValue: 'دستی + بند دوشی قابل تنظیم',
        price: 1650000,
        originalPrice: 1890000,
        stock: 7,
        image: crossbodyBagImg,
      },
      {
        id: 'sofia-sand',
        label: 'شنی مات · تک‌سایز',
        colorName: 'شنی مات',
        colorHex: '#c7b8a8',
        optionGroupLabel: 'نحوه حمل',
        optionValue: 'دستی + بند دوشی قابل تنظیم',
        price: 1650000,
        stock: 4,
        image: crossbodyBagImg,
      },
    ],
    specs: [
      { label: 'ابعاد (نمونه)', value: '۲۲ × ۱۶ × ۸ سانتی‌متر' },
      { label: 'جنس رویه', value: 'چرم مصنوعی مات با دوخت تمیز و یراق برنجی برس‌خورده' },
      { label: 'فضای داخلی', value: 'دارای آستر پارچه‌ای و جیب مخفی زیپ‌دار' },
    ],
    faqs: [
      {
        question: 'گوشی موبایل و کیف پول داخل این کیف جا می‌شوند؟',
        answer:
          'بله، ابعاد داخلی به‌گونه‌ای است که گوشی، جاکارتی، کلید و لوازم ضروری روزانه به‌راحتی در آن قرار می‌گیرند.',
      },
    ],
  },
  {
    id: 'lumy-jogger-cargo',
    title: 'شلوار جاگر کارگو شش‌جیب لومی مدل Street',
    englishModel: 'LUMY Street Cargo Jogger',
    brandName: 'LUMY Clothing',
    categoryId: 'joggers',
    categoryLabel: 'شلوار جاگر',
    image: cargoJoggerSvg,
    gallery: [cargoJoggerSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'شلوار جاگر کارگو با جیب‌های بغل پاکتی، فرم اسپرت و کمرکش راحت برای استایل‌های خیابانی.',
    fullDescription:
      'مدل Street برای علاقه‌مندان به استایل اسپرت و روزمره طراحی شده و با هودی، کراپ‌تاپ و کتانی سفید ترکیبی جوان‌پسند می‌سازد.',
    variants: [
      {
        id: 'cargo-stone-38',
        label: 'خاکی سنگی · سایز ۳۶-۳۸',
        colorName: 'خاکی سنگی',
        colorHex: '#5a534e',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۳۶-۳۸',
        price: 1290000,
        originalPrice: 1450000,
        stock: 10,
        image: cargoJoggerSvg,
      },
      {
        id: 'cargo-black-40',
        label: 'مشکی مات · سایز ۴۰-۴۲',
        colorName: 'مشکی مات',
        colorHex: '#231f20',
        optionGroupLabel: 'سایز شلوار',
        optionValue: 'سایز ۴۰-۴۲',
        price: 1290000,
        stock: 6,
        image: cargoJoggerSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان بنگال کشی خوش‌فرم' },
      { label: 'تعداد جیب', value: '۶ جیب کاربردی (جلو، پشت و بغل ران)' },
      { label: 'استایل', value: 'اسپرت و کژوال روزمره' },
    ],
    faqs: [],
  },
  {
    id: 'lumy-dors-cozyzip',
    title: 'هودی دورس زیپ‌دار اورسایز لومی مدل Cozy Zip',
    englishModel: 'LUMY Cozy Zip Hoodie',
    brandName: 'LUMY Clothing',
    categoryId: 'dors',
    categoryLabel: 'دورس و هودی',
    image: hoodieZipSvg,
    gallery: [hoodieZipSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'هودی زیپ‌دار کلاه‌دار با جیب کانگورویی و زیپ هم‌رنگ تم لومی، مناسب لایه‌چینی روزانه.',
    fullDescription:
      'Cozy Zip یک انتخاب همه‌کاره برای استایل‌های دانشگاهی، سفر و پیاده‌روی است که می‌توانید آن را به‌صورت باز روی تیشرت یا بسته همراه با جاگر بپوشید.',
    variants: [
      {
        id: 'zip-cream-1',
        label: 'کرم عاجی · سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'کرم عاجی',
        colorHex: '#ede6df',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۱ (۳۶ تا ۴۰)',
        price: 1380000,
        originalPrice: 1580000,
        stock: 11,
        image: hoodieZipSvg,
      },
      {
        id: 'zip-cream-2',
        label: 'کرم عاجی · سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'کرم عاجی',
        colorHex: '#ede6df',
        optionGroupLabel: 'سایز',
        optionValue: 'سایز ۲ (۴۲ تا ۴۶)',
        price: 1380000,
        stock: 5,
        image: hoodieZipSvg,
      },
    ],
    specs: [
      { label: 'مدل بسته شدن', value: 'زیپ فلزی تمام‌قد روان' },
      { label: 'کلاه', value: 'کلاه دولایه خوش‌فرم' },
      { label: 'جیب', value: 'جیب دوطرفه جلو' },
    ],
    faqs: [],
  },
  {
    id: 'lumy-knit-cardigan',
    title: 'کاردیگان بافت دکمه‌دار لومی مدل Lino',
    englishModel: 'LUMY Lino Knit Cardigan',
    brandName: 'LUMY Clothing',
    categoryId: 'knitwear',
    categoryLabel: 'لباس بافت',
    image: knitCardiganSvg,
    gallery: [knitCardiganSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ژاکت بافت یقه هفت با دکمه‌های کلاسیک، بافت ریب عمودی و رنگ کاراملی خاکی.',
    fullDescription:
      'کاردیگان Lino برای روزهایی که به دنبال ترکیبی لطیف و دخترانه هستید طراحی شده و روی تیشرت سفید یا یقه اسکی جلوه‌ای مرتب دارد.',
    variants: [
      {
        id: 'lino-camel-free',
        label: 'کاراملی خاکی · فری‌سایز',
        colorName: 'کاراملی خاکی',
        colorHex: '#b6957d',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (مناسب ۳۶ تا ۴۴)',
        price: 1520000,
        stock: 8,
        image: knitCardiganSvg,
      },
    ],
    specs: [
      { label: 'فرم یقه', value: 'یقه هفت با ردیف دکمه‌های جلو' },
      { label: 'نوع بافت (نمونه)', value: 'بافت راه‌راه عمودی خوش‌فرم' },
      { label: 'قد لباس', value: 'حدود ۶۲ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'lumy-scarf-tartan',
    title: 'بیگ اسکارف چهارخانه کلاسیک لومی مدل Tartan',
    englishModel: 'LUMY Tartan Big Scarf',
    brandName: 'LUMY Clothing',
    categoryId: 'scarves',
    categoryLabel: 'بیگ اسکارف',
    image: plaidScarfSvg,
    gallery: [plaidScarfSvg, bigScarfImg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'شال چهارخانه زرشکی و کرم با ریشه‌های بلند و گرمای دلپذیر برای استایل‌های زمستانی.',
    fullDescription:
      'طرح چهارخانه زرشکی و کرم مدل Tartan یکی از پرفروش‌ترین ترکیب‌های فصلی است که کنار پالتو و دورس‌های تک‌رنگ جلوه خاصی می‌سازد.',
    variants: [
      {
        id: 'tartan-burgundy-std',
        label: 'چهارخانه زرشکی و کرم',
        colorName: 'چهارخانه زرشکی',
        colorHex: '#7a1226',
        optionGroupLabel: 'ابعاد',
        optionValue: '۲۰۰ × ۸۰ سانتی‌متر',
        price: 720000,
        originalPrice: 840000,
        stock: 18,
        image: plaidScarfSvg,
      },
    ],
    specs: [
      { label: 'ابعاد (نمونه)', value: '۲۰۰ × ۸۰ سانتی‌متر' },
      { label: 'جنس بافت', value: 'کشمرین لطیف با گرمای مطلوب' },
      { label: 'طرح', value: 'چهارخانه زرشکی، کرم و قهوه‌ای تیره' },
    ],
    faqs: [],
  },
  {
    id: 'lumy-bag-atelier',
    title: 'توت‌بگ روزمره ترکیبی لومی مدل Atelier',
    englishModel: 'LUMY Atelier Everyday Tote',
    brandName: 'LUMY Clothing',
    categoryId: 'bags',
    categoryLabel: 'کیف و اکسسوری',
    image: toteBagSvg,
    gallery: [toteBagSvg],
    hasVariants: false,
    shortDescription:
      'توت‌بگ جادار از کانواس ضخیم با جزئیات چرمی زرشکی، مناسب دانشگاه، کار و خرید روزانه.',
    fullDescription:
      'توت‌بگ Atelier ترکیب پارچه کانواس مقاوم و پایه چرم مصنوعی به رنگ زرشکی برند لومی است تا وسایل روزانه و لپ‌تاپ ۱۳ اینچی شما را با نظم حمل کند.',
    variants: [
      {
        id: 'atelier-canvas-wine',
        label: 'بژ کانواس و زرشکی',
        colorName: 'بژ و زرشکی',
        colorHex: '#6b1022',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '۳۸ × ۳۲ × ۱۲ سانتی‌متر',
        price: 1190000,
        stock: 10,
        image: toteBagSvg,
      },
    ],
    specs: [
      { label: 'ابعاد (نمونه)', value: '۳۸ × ۳۲ × ۱۲ سانتی‌متر' },
      { label: 'جنس بدنه', value: 'کانواس ضخیم + بند و پایه چرم مصنوعی زرشکی' },
      { label: 'گنجایش', value: 'مناسب دفتر، تبلت، لپ‌تاپ ۱۳ اینچ و وسایل شخصی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
