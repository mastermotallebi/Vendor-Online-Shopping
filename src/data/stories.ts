import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'coat'
  | 'sneakers'
  | 'bag'
  | 'perfume'
  | 'backpack'
  | 'hoodie'
  | 'watch'
  | 'glasses';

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
    id: 'story-zara-coat',
    title: 'پالتو زارا',
    icon: 'coat',
    badge: 'بار جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ترنچ‌کت پشمی زارا از کالکشن استانبول',
        caption: 'دوخت ساختاریافته با ۷۵٪ پشم طبیعی، آماده ثبت سفارش در سایزهای M و L.',
        accentLabel: 'Zara Turkey',
        targetProductId: 'zara-wool-trench',
        gradientClass: 'from-zinc-900 via-rose-950 to-slate-900',
      },
      {
        id: 'st-1-2',
        headline: 'بررسی دقیق سایز و رنگ پیش از ثبت سفارش',
        caption: 'انتخاب رنگ شتری یا ذغالی همراه با مشاهده موجودی لحظه‌ای شعبه ترکیه.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'zara-wool-trench',
        gradientClass: 'from-slate-950 via-zinc-800 to-slate-900',
      },
    ],
  },
  {
    id: 'story-nike-sneakers',
    title: 'کتانی نایکی',
    icon: 'sneakers',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-2-1',
        headline: 'کتانی اورجینال با جعبه و کد SKU معتبر',
        caption: 'خرید مستقیم از نمایندگی نایکی ترکیه با تحویل ۶ تا ۹ روز کاری.',
        accentLabel: 'Nike TR',
        targetProductId: 'nike-p6000-runner',
        gradientClass: 'from-slate-900 via-zinc-800 to-slate-950',
      },
    ],
  },
  {
    id: 'story-leather-bag',
    title: 'کیف چرم',
    icon: 'bag',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کیف دوشی چرم طبیعی مانگو',
        caption: 'چرم گاوی با یراق برنجی مات و کاور محافظ اصلی فروشگاه ترکیه.',
        accentLabel: 'Mango TR',
        targetProductId: 'mango-leather-crossbody',
        gradientClass: 'from-stone-900 via-amber-950 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-sephora',
    title: 'عطر و سرم',
    icon: 'perfume',
    badge: 'اصل ترکیه',
    slides: [
      {
        id: 'st-4-1',
        headline: 'خرید مستقیم از سفورا استانبول',
        caption: 'ادوپرفیوم‌های پلمپ کارخانه و سرم‌های آبرسان پوست با بچ‌کد قابل استعلام.',
        accentLabel: 'Sephora TR',
        targetProductId: 'sephora-amber-duo',
        gradientClass: 'from-zinc-900 via-rose-950 to-neutral-950',
      },
    ],
  },
  {
    id: 'story-backpack',
    title: 'کوله سفر',
    icon: 'backpack',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کوله‌پشتی ۳۰ لیتری های سیرا مدل Karadon',
        caption: 'ضدآب و سبک با محفظه لپ‌تاپ ۱۶ اینچی و ابعاد استاندارد کابین هواپیما.',
        accentLabel: 'سفر و کمپ',
        targetProductId: 'highsierra-karadon-30l',
        gradientClass: 'from-slate-900 via-teal-950 to-slate-950',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی برشکا',
    icon: 'hoodie',
    slides: [
      {
        id: 'st-6-1',
        headline: 'هودی دورس سنگین ۴۲۰ گرمی',
        caption: 'نخ‌پنبه خالص با برش آزاد و راحت از کالکشن جدید Bershka.',
        accentLabel: 'Bershka TR',
        targetProductId: 'bershka-heavy-hoodie',
        gradientClass: 'from-slate-900 via-slate-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-watch',
    title: 'ساعت مچی',
    icon: 'watch',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ساعت مچی مینیمال Fossil با بند چرم',
        caption: 'موتور کوارتز دقیق و مقاومت آب ۵ATM همراه با جعبه اصلی برند.',
        accentLabel: 'Fossil TR',
        targetProductId: 'fossil-minimal-watch',
        gradientClass: 'from-zinc-900 via-stone-800 to-zinc-950',
      },
    ],
  },
  {
    id: 'story-sunglasses',
    title: 'عینک آفتابی',
    icon: 'glasses',
    slides: [
      {
        id: 'st-8-1',
        headline: 'عینک پلاریزه Ray-Ban اورجینال',
        caption: 'فریم استات لاک‌پشتی با محافظت کامل UV400 از نمایندگی اپتیک استانبول.',
        accentLabel: 'Ray-Ban TR',
        targetProductId: 'rayban-sunglasses-classic',
        gradientClass: 'from-neutral-900 via-amber-950 to-slate-950',
      },
    ],
  },
];
