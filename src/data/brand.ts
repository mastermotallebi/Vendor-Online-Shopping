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
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'vendor_shop',
  persianName: 'وندور آنلاین شاپ',
  latinName: 'VENDOR ONLINE SHOP',
  domainTitle: 'خرید و ثبت سفارش از برندهای خارجی در ترکیه',
  slogan: 'خرید مستقیم برندهای روز دنیا از ترکیه',
  description:
    'فروشگاه اینترنتی وندور آنلاین شاپ؛ بستر پیش‌نمایش انتخاب، بررسی سایز و رنگ و ثبت سفارش آنلاین محصولات اورجینال برندهای خارجی از فروشگاه‌های معتبر ترکیه.',
  previewNotice:
    'پیش‌نمایش طراحی وندور آنلاین شاپ؛ محصولات، قیمت‌ها و زمان تحویل از ترکیه نمونه هستند.',
  palette: {
    primary: '#be123c',
    primaryHover: '#9f1239',
    primarySoft: 'rgba(190, 18, 60, 0.1)',
    secondary: '#0f766e',
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceAlt: '#f1f5f9',
    text: '#0f172a',
    muted: '#475569',
    border: '#e2e8f0',
    dark: '#1a1b1f',
    darkElevated: '#24252a',
  },
  searchKeywords: [
    'پالتو زارا',
    'کتانی نایکی',
    'کیف چرم مانگو',
    'عطر و سرم سفورا',
    'کوله‌پشتی سفر',
    'هودی برشکا',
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
