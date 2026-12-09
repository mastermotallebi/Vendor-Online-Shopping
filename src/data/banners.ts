import type { CategoryId } from './categories';

import heroTurkeyFashionImg from '../assets/images/hero_turkey_fashion_1796808755316.jpg';
import tailoredCoatImg from '../assets/images/product_tailored_coat_1796808757032.jpg';
import runningSneakersImg from '../assets/images/product_running_sneakers_1796808756983.jpg';
import leatherHandbagImg from '../assets/images/product_leather_handbag_1796808756316.jpg';
import skincarePerfumeImg from '../assets/images/product_skincare_perfume_1796808756761.jpg';
import travelBackpackImg from '../assets/images/product_travel_backpack_1796808758847.jpg';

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

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-turkey-collection',
    eyebrow: 'سفارش مستقیم از نمایندگی‌های ترکیه',
    title: 'خرید برندهای روز دنیا از استانبول',
    subtitle: 'جدیدترین کالکشن‌های Zara، Mango و Massimo Dutti با تضمین اصالت و قیمت شفاف تومانی در وندور آنلاین شاپ',
    ctaLabel: 'مشاهده کالکشن پوشاک',
    targetProductId: 'zara-wool-trench',
    image: heroTurkeyFashionImg,
    gradientBg: 'from-[#111216] via-[#1a1b1f] to-[#2b121b]',
  },
  {
    id: 'slide-sneakers',
    eyebrow: 'کفش و کتانی اورجینال',
    title: 'جدیدترین مدل‌های نایکی و تیمبرلند',
    subtitle: 'سفارش سایز دقیق اروپایی با جعبه اصلی کارخانه و تحویل سریع از انبار استانبول',
    ctaLabel: 'بررسی کتانی نایکی',
    targetProductId: 'nike-p6000-runner',
    image: runningSneakersImg,
    gradientBg: 'from-[#0f172a] via-[#1e293b] to-[#111827]',
  },
  {
    id: 'slide-sephora',
    eyebrow: 'زیبایی، عطر و مراقبت پوست',
    title: 'خرید مطمئن از سفورا ترکیه',
    subtitle: 'عطرهای اورجینال و سرم‌های تخصصی پوست دارای بچ‌کد معتبر بدون واسطه اضافی',
    ctaLabel: 'مشاهده محصولات زیبایی',
    targetCategory: 'beauty',
    image: skincarePerfumeImg,
    gradientBg: 'from-[#18181b] via-[#27272a] to-[#3b1522]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-apparel',
    tag: 'استایل فصلی اروپا',
    title: 'خوش‌استایل بپوش',
    subtitle: 'پالتو، کت و هودی برندهای ترک',
    categoryId: 'apparel',
    image: tailoredCoatImg,
    surfaceGradient: 'from-zinc-900 via-neutral-800 to-rose-950',
  },
  {
    id: 'quad-footwear',
    tag: 'کتانی و بوت اورجینال',
    title: 'گام‌های راحت روزمره',
    subtitle: 'نایکی و تیمبرلند با جعبه اصلی',
    categoryId: 'footwear',
    image: runningSneakersImg,
    surfaceGradient: 'from-slate-900 via-slate-800 to-zinc-900',
  },
  {
    id: 'quad-bags',
    tag: 'کیف چرم و سفر',
    title: 'تیپ خودتو کامل کن',
    subtitle: 'کیف دوشی مانگو و کوله‌پشتی سفر',
    categoryId: 'bags',
    image: leatherHandbagImg,
    surfaceGradient: 'from-stone-900 via-zinc-800 to-amber-950',
  },
  {
    id: 'quad-beauty',
    tag: 'سفارش از سفورا ترکیه',
    title: 'عطر و مراقبت پوست',
    subtitle: 'تضمین اصالت با بچ‌کد رسمی',
    categoryId: 'beauty',
    image: skincarePerfumeImg,
    surfaceGradient: 'from-neutral-900 via-slate-900 to-rose-950',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-zara', name: 'ZARA', subtitle: 'پوشاک و کالکشن فصلی اروپا' },
  { id: 'b-massimo', name: 'Massimo Dutti', subtitle: 'پوشاک رسمی و کلاسیک' },
  { id: 'b-mango', name: 'MANGO', subtitle: 'کیف، پالتو و استایل مدرن' },
  { id: 'b-nike', name: 'NIKE', subtitle: 'کتانی رانینگ و ورزشی' },
  { id: 'b-sephora', name: 'SEPHORA', subtitle: 'عطر و مراقبت تخصصی پوست' },
  { id: 'b-bershka', name: 'Bershka', subtitle: 'استریت‌ویر و پوشاک روزمره' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-pullbear', name: 'Pull&Bear', subtitle: 'مد کژوال و جوان‌پسند' },
  { id: 'b-stradivarius', name: 'Stradivarius', subtitle: 'اکسسوری و لباس زنانه' },
  { id: 'b-timberland', name: 'Timberland', subtitle: 'بوت چرم و تجهیزات سفر' },
  { id: 'b-adidas', name: 'adidas', subtitle: 'کفش و پوشاک اسپرت' },
  { id: 'b-rayban', name: 'Ray-Ban', subtitle: 'عینک آفتابی پلاریزه' },
  { id: 'b-fossil', name: 'FOSSIL', subtitle: 'ساعت مچی و چرم کلاسیک' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-bags',
    title: 'کیف‌های چرم و کوله‌پشتی سفر',
    subtitle: 'از کیف دوشی روزمره مانگو تا کوله‌های ۳۰ لیتری ضدآب',
    categoryId: 'bags',
    image: travelBackpackImg,
  },
  {
    id: 'spot-beauty',
    title: 'عطرهای اورجینال و مراقبت پوست',
    subtitle: 'خرید مستقیم از شعب معتبر سفورا در استانبول',
    categoryId: 'beauty',
    image: skincarePerfumeImg,
  },
];
