export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'lumy',
  persianName: 'لومی',
  latinName: 'LUMY Clothing',
  domainTitle: 'پوشاک و اکسسوری زنانه و دخترانه',
  slogan: 'سادگی، زیبایی و استایل شخصی تو',
  description:
    'فروشگاه اینترنتی لومی (LUMY Clothing)؛ مجموعه‌ای گزیده از شلوار جاگر، دورس، لباس بافت، بیگ اسکارف و کیف با تمرکز بر استایل‌های کژوال، مینیمال، اسپرت و فصلی برای ست‌های روزمره و متفاوت.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و مشخصات ارائه‌شده در این صفحه نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/830453956_18117910757283527_4794891198343547914_n_d01f1ee9.jpg`,
  palette: {
    primary: '#530215',
    primaryHover: '#3b010f',
    primarySoft: 'rgba(83, 2, 21, 0.09)',
    secondary: '#2f6b55',
    background: '#faf7f7',
    surface: '#ffffff',
    surfaceAlt: '#f5eff0',
    text: '#1c0f13',
    muted: '#6c5b60',
    border: '#eadfe2',
    dark: '#530215',
    darkElevated: '#68091f',
  },
  searchKeywords: [
    'شلوار جاگر',
    'دورس اورسایز',
    'لباس بافت',
    'بیگ اسکارف',
    'کیف کراس‌بادی',
    'استایل کژوال',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
