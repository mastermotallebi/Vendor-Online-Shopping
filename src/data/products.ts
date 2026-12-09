import type { CategoryId } from './categories';

import tailoredCoatImg from '../assets/images/product_tailored_coat_1796808757032.jpg';
import runningSneakersImg from '../assets/images/product_running_sneakers_1796808756983.jpg';
import leatherHandbagImg from '../assets/images/product_leather_handbag_1796808756316.jpg';
import skincarePerfumeImg from '../assets/images/product_skincare_perfume_1796808756761.jpg';
import travelBackpackImg from '../assets/images/product_travel_backpack_1796808758847.jpg';
import oversizedHoodieSvg from '../assets/images/product_oversized_hoodie.svg';
import chelseaBootsSvg from '../assets/images/product_chelsea_boots.svg';
import tailoredBlazerSvg from '../assets/images/product_tailored_blazer.svg';
import classicWatchSvg from '../assets/images/product_classic_watch.svg';
import designerSunglassesSvg from '../assets/images/product_designer_sunglasses.svg';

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
  originStore: string;
  deliveryEstimate: string;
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
    id: 'zara-wool-trench',
    title: 'پالتو ترنچ‌کت پشمی زارا مدل Double-Breasted',
    englishModel: 'Zara Wool Blend Belted Trench Coat',
    brandName: 'Zara TR',
    originStore: 'فروشگاه رسمی Zara ترکیه (استانبول)',
    deliveryEstimate: 'ارسال از ترکیه · تحویل ۷ تا ۱۰ روز کاری',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک و پالتو',
    image: tailoredCoatImg,
    gallery: [tailoredCoatImg, tailoredBlazerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن جدید',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ‌کت کلاسیک با ۷۵٪ پشم طبیعی، کمربند هم‌رنگ و دوخت ساختاریافته از کالکشن پاییز و زمستان زارا ترکیه.',
    fullDescription:
      'این مدل از شعبه رسمی زارا ترکیه تامین می‌شود و با برش دو ردیفه دکمه، آستر ساتن تنفس‌پذیر و پارچه پشمی متراکم، گرمای مطلوب و ایستایی شیک را در استایل روزمره و رسمی فراهم می‌کند.',
    variants: [
      {
        id: 'zara-coat-camel-m',
        label: 'شتری کلاسیک · سایز M',
        colorName: 'شتری کلاسیک',
        colorHex: '#b88a58',
        optionGroupLabel: 'سایز اروپایی',
        optionValue: 'Size M (EU 38-40)',
        price: 11850000,
        originalPrice: 13400000,
        stock: 6,
        image: tailoredCoatImg,
      },
      {
        id: 'zara-coat-camel-l',
        label: 'شتری کلاسیک · سایز L',
        colorName: 'شتری کلاسیک',
        colorHex: '#b88a58',
        optionGroupLabel: 'سایز اروپایی',
        optionValue: 'Size L (EU 42)',
        price: 11850000,
        originalPrice: 13400000,
        stock: 4,
        image: tailoredCoatImg,
      },
      {
        id: 'zara-coat-charcoal-m',
        label: 'ذغالی تیره · سایز M',
        colorName: 'ذغالی تیره',
        colorHex: '#27272a',
        optionGroupLabel: 'سایز اروپایی',
        optionValue: 'Size M (EU 38-40)',
        price: 12200000,
        stock: 0,
        image: tailoredCoatImg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف', value: '۷۵٪ پشم طبیعی، ۲۵٪ پلی‌آمید مقاوم' },
      { label: 'کشور تامین‌کننده', value: 'خرید مستقیم از نمایندگی Zara ترکیه با فاکتور رسمی' },
      { label: 'فرم تن‌خور', value: 'Regular Tailored با کمربند قابل تنظیم' },
      { label: 'نگهداری', value: 'خشکشویی تخصصی برای حفظ فرم شانه و یقه' },
    ],
    faqs: [
      {
        question: 'آیا سایزبندی زارا ترکیه مطابق جدول استاندارد اروپا است؟',
        answer: 'بله، تمامی پوشاک زارا با استاندارد سایز EU عرضه می‌شوند و اندازه M مناسب قد ۱۶۸ تا ۱۷۸ سانتی‌متر است.',
      },
      {
        question: 'کالا با تگ و بسته اصلی فروشگاه ارسال می‌شود؟',
        answer: 'بله، سفارش‌ها با تگ بارکددار فروشگاه ترکیه و بسته‌بندی وندور آنلاین شاپ به ایران ارسال می‌شوند.',
      },
    ],
  },
  {
    id: 'nike-p6000-runner',
    title: 'کتانی رانینگ و روزمره نایکی مدل Air Stride Leather',
    englishModel: 'Nike Air Stride Retro Runner',
    brandName: 'Nike TR',
    originStore: 'نمایندگی رسمی Nike ترکیه',
    deliveryEstimate: 'ارسال مستقیم از استانبول · ۶ تا ۹ روز کاری',
    categoryId: 'footwear',
    categoryLabel: 'کفش و کتانی',
    image: runningSneakersImg,
    gallery: [runningSneakersImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش ترکیه',
    bestSellerRank: 2,
    shortDescription:
      'کتانی سبک با رویه چرم طبیعی و مش تنفس‌پذیر، زیره نرم EVA و طراحی رترو مناسب پیاده‌روی طولانی.',
    fullDescription:
      'این مدل از نمایندگی معتبر Nike در استانبول تهیه شده و با ترکیب رنگ استخوانی و ذغالی، به‌سادگی با استایل اسپرت و کژوال ست می‌شود. کفی ارگونومیک آن فشار پاشنه را در استفاده روزانه کاهش می‌دهد.',
    variants: [
      {
        id: 'nike-41-ivory',
        label: 'استخوانی / ذغالی · سایز ۴۱',
        colorName: 'استخوانی و ذغالی',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'EU 41 (26 cm)',
        price: 9450000,
        originalPrice: 10900000,
        stock: 8,
        image: runningSneakersImg,
      },
      {
        id: 'nike-42-ivory',
        label: 'استخوانی / ذغالی · سایز ۴۲',
        colorName: 'استخوانی و ذغالی',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'EU 42 (26.5 cm)',
        price: 9450000,
        originalPrice: 10900000,
        stock: 5,
        image: runningSneakersImg,
      },
      {
        id: 'nike-43-graphite',
        label: 'خاکستری مات · سایز ۴۳',
        colorName: 'خاکستری مات',
        colorHex: '#475569',
        optionGroupLabel: 'سایز کفش (EU)',
        optionValue: 'EU 43 (27.5 cm)',
        price: 9750000,
        stock: 3,
        image: runningSneakersImg,
      },
    ],
    specs: [
      { label: 'جنس رویه', value: 'چرم طبیعی دباغی‌شده + پنل مش تنفس‌پذیر' },
      { label: 'تضمین اصالت', value: 'دارای کد SKU قابل استعلام در سایت رسمی Nike' },
      { label: 'زیره میانی', value: 'فوم سبک جذب ضربه با آج لاستیکی ضدلغزش' },
      { label: 'وزن هر لنگه', value: 'حدود ۲۹۵ گرم' },
    ],
    faqs: [
      {
        question: 'آیا جعبه اصلی کفش همراه سفارش ارسال می‌شود؟',
        answer: 'بله، تمامی کتانی‌های اورجینال همراه با جعبه اصلی و کد سریال کارخانه ارسال می‌شوند.',
      },
    ],
  },
  {
    id: 'mango-leather-crossbody',
    title: 'کیف دوشی چرم طبیعی مانگو مدل Atelier Brass',
    englishModel: 'Mango Leather Crossbody Bag',
    brandName: 'Mango TR',
    originStore: 'فروشگاه رسمی Mango ترکیه',
    deliveryEstimate: 'آماده ارسال · ۵ تا ۸ روز کاری',
    categoryId: 'bags',
    categoryLabel: 'کیف و کوله‌پشتی',
    image: leatherHandbagImg,
    gallery: [leatherHandbagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کیف دوشی ساختاریافته با چرم گاوی درجه یک، قفل فلزی برنجی مات و بند قابل تنظیم.',
    fullDescription:
      'Atelier Brass از سری منتخب چرم مانگو با لبه‌دوزی دقیق، دو محفظه داخلی مجزا و جیب زیپ‌دار، انتخابی ماندگار برای استفاده روزمره و قرارهای رسمی است.',
    variants: [
      {
        id: 'mango-espresso',
        label: 'قهوه‌ای اسپرسو',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3f2a21',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '24 × 17 × 8 cm',
        price: 7850000,
        originalPrice: 8900000,
        stock: 7,
        image: leatherHandbagImg,
      },
      {
        id: 'mango-black',
        label: 'مشکی کلاسیک',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد کیف',
        optionValue: '24 × 17 × 8 cm',
        price: 7850000,
        stock: 5,
        image: leatherHandbagImg,
      },
    ],
    specs: [
      { label: 'متریال رویه', value: '۱۰۰٪ چرم گاوی طبیعی با پرداخت نرم' },
      { label: 'یراق‌آلات', value: 'آلیاژ برنج برس‌خورده ضدتغییر رنگ' },
      { label: 'نوع حمل', value: 'دسته دستی کوتاه + بند دوشی بلند جداشونده' },
    ],
    faqs: [
      {
        question: 'کیسه محافظ پارچه‌ای (Dust Bag) همراه کیف وجود دارد؟',
        answer: 'بله، کیف به همراه کاور پارچه‌ای اصلی برند Mango بسته‌بندی و ارسال می‌شود.',
      },
    ],
  },
  {
    id: 'sephora-amber-duo',
    title: 'ست ادوپرفیوم امبر و سرم آبرسان پوست سفورا ترکیه',
    englishModel: 'Atelier Amber EDP 100ml + Hydra Serum',
    brandName: 'Sephora TR',
    originStore: 'شعبه Sephora استانبول (زورلو سنتر)',
    deliveryEstimate: 'تحویل تضمین‌شده · ۶ تا ۹ روز کاری',
    categoryId: 'beauty',
    categoryLabel: 'عطر و مراقبت پوست',
    image: skincarePerfumeImg,
    gallery: [skincarePerfumeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'تخفیف فصلی',
    bestSellerRank: 4,
    shortDescription:
      'ادوپرفیوم ۱۰۰ میلی‌لیتری با رایحه کهربا و چوب سدر به همراه سرم هیالورونیک خالص ۳۰ میلی‌لیتر.',
    fullDescription:
      'این ست برگزیده مستقیماً از فروشگاه رسمی سفورا در استانبول تهیه می‌شود و دارای بچ‌کد اصالت کارخانه برای استعلام آنلاین است. سرم آبرسان بدون الکل و پارابن برای روتین روزانه طراحی شده است.',
    variants: [
      {
        id: 'sephora-set-100',
        label: 'پک کامل عطر ۱۰۰ میل + سرم ۳۰ میل',
        colorName: 'کهربایی / شیشه‌ای',
        colorHex: '#b45309',
        optionGroupLabel: 'حجم پکیج',
        optionValue: '100ml EDP + 30ml Serum',
        price: 8200000,
        originalPrice: 9600000,
        stock: 9,
        image: skincarePerfumeImg,
      },
      {
        id: 'sephora-edp-50',
        label: 'تک عطر ادوپرفیوم ۵۰ میلی‌لیتر',
        colorName: 'کهربایی',
        colorHex: '#92400e',
        optionGroupLabel: 'حجم پکیج',
        optionValue: '50ml Eau de Parfum',
        price: 5350000,
        stock: 11,
        image: skincarePerfumeImg,
      },
    ],
    specs: [
      { label: 'اصالت کالا', value: 'دارای بچ‌کد حک‌شده و پلمپ سلفون کارخانه' },
      { label: 'نت‌های رایحه', value: 'برگاموت، کهربای گرم، وانیل ماداگاسکار و چوب صندل' },
      { label: 'ترکیبات سرم', value: 'هیالورونیک اسید چندمولکولی + نیاسینامید ۲٪' },
    ],
    faqs: [
      {
        question: 'آیا امکان استعلام بچ‌کد پیش از تحویل وجود دارد؟',
        answer: 'بله، تصویر بچ‌کد ثبت‌شده روی جعبه در زمان پردازش سفارش در استانبول برای خریدار قابل بررسی است.',
      },
    ],
  },
  {
    id: 'highsierra-karadon-30l',
    title: 'کوله‌پشتی ۳۰ لیتری های سیرا مدل Karadon ضدآب',
    englishModel: 'High Sierra Karadon 30L Travel Pack',
    brandName: 'High Sierra',
    originStore: 'فروشگاه تخصصی سفر استانبول',
    deliveryEstimate: 'ارسال فوری از انبار ترکیه · ۵ تا ۷ روز کاری',
    categoryId: 'bags',
    categoryLabel: 'کیف و کوله‌پشتی',
    image: travelBackpackImg,
    gallery: [travelBackpackImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کوله‌پشتی مقاوم ۳۰ لیتری با پارچه ریپ‌استاپ ضدآب، محفظه لپ‌تاپ ۱۶ اینچی و بندهای ارگونومیک.',
    fullDescription:
      'مدل Karadon برای سفرهای شهری، کوهنوردی سبک و حمل مطمئن تجهیزات طراحی شده است. پشتی تنفس‌پذیر و سگک‌های فشرده‌سازی جانبی، وزن بار را به‌خوبی روی شانه‌ها توزیع می‌کنند.',
    variants: [
      {
        id: 'karadon-teal-30',
        label: 'سبزآبی تیره · ۳۰ لیتر',
        colorName: 'سبزآبی تیره',
        colorHex: '#0f766e',
        optionGroupLabel: 'ظرفیت',
        optionValue: '30 Liter · Laptop 16"',
        price: 5120000,
        originalPrice: 5950000,
        stock: 12,
        image: travelBackpackImg,
      },
      {
        id: 'karadon-charcoal-30',
        label: 'ذغالی مات · ۳۰ لیتر',
        colorName: 'ذغالی مات',
        colorHex: '#334155',
        optionGroupLabel: 'ظرفیت',
        optionValue: '30 Liter · Laptop 16"',
        price: 5120000,
        stock: 6,
        image: travelBackpackImg,
      },
    ],
    specs: [
      { label: 'حجم داخلی', value: '۳۰ لیتر استاندارد کابین هواپیما' },
      { label: 'جنس بدنه', value: 'نایلون ریپ‌استاپ مقاوم در برابر باران و سایش' },
      { label: 'محفظه لپ‌تاپ', value: 'جیب ضربه‌گیر اختصاصی تا ۱۶ اینچ' },
    ],
    faqs: [
      {
        question: 'آیا برای سفرهای هوایی به‌عنوان ساک دستی داخل کابین مجاز است؟',
        answer: 'بله، ابعاد این کوله دقیقاً مطابق با استاندارد کیف دستی داخل کابین ایرلاین‌های بین‌المللی است.',
      },
    ],
  },
  {
    id: 'bershka-heavy-hoodie',
    title: 'هودی دورس سنگین برشکا مدل Boxy Fit Cotton',
    englishModel: 'Bershka Heavyweight Boxy Hoodie',
    brandName: 'Bershka TR',
    originStore: 'فروشگاه رسمی Bershka ترکیه',
    deliveryEstimate: 'تحویل ۷ تا ۱۰ روز کاری از ترکیه',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک و پالتو',
    image: oversizedHoodieSvg,
    gallery: [oversizedHoodieSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'هودی نخ‌پنبه ۴۲۰ گرمی با دوخت آزاد، کلاه دولایه و جیب کانگورویی از کلکسیون استریت‌ویر برشکا.',
    fullDescription:
      'پارچه ۱۰۰٪ پنبه شسته‌شده برشکا در کنار ایستایی سرشانه افتاده (Drop Shoulder)، این هودی را به یک آیتم راحت و بادوام برای فصول خنک تبدیل کرده است.',
    variants: [
      {
        id: 'bershka-slate-m',
        label: 'طوسی دودی · سایز M',
        colorName: 'طوسی دودی',
        colorHex: '#334155',
        optionGroupLabel: 'سایز',
        optionValue: 'Size M (Relaxed)',
        price: 3480000,
        originalPrice: 3980000,
        stock: 10,
        image: oversizedHoodieSvg,
      },
      {
        id: 'bershka-black-l',
        label: 'مشکی ذغالی · سایز L',
        colorName: 'مشکی ذغالی',
        colorHex: '#0f172a',
        optionGroupLabel: 'سایز',
        optionValue: 'Size L (Relaxed)',
        price: 3480000,
        stock: 7,
        image: oversizedHoodieSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: '۱۰۰٪ پنبه ارگانیک با گرماژ ۴۲۰ گرم' },
      { label: 'برش و قواره', value: 'Boxy Oversized' },
    ],
    faqs: [],
  },
  {
    id: 'timberland-chelsea-boot',
    title: 'بوت چرم مردانه تیمبرلند مدل Heritage Chelsea',
    englishModel: 'Timberland Heritage Chelsea Leather Boot',
    brandName: 'Timberland TR',
    originStore: 'فروشگاه رسمی Timberland ترکیه',
    deliveryEstimate: 'ارسال مستقیم · ۷ تا ۱۱ روز کاری',
    categoryId: 'footwear',
    categoryLabel: 'کفش و کتانی',
    image: chelseaBootsSvg,
    gallery: [chelseaBootsSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'نیم‌بوت چرم طبیعی ضدآب با کش جانبی منعطف و زیره آج‌دار مقاوم در برابر لغزش و سرما.',
    fullDescription:
      'طراحی بی‌زمان چلسی‌بوت تیمبرلند همراه با کفی ضدخستگی، برای روزهای بارانی و استایل زمستانی در کنار پالتو و شلوار کتان بهترین انتخاب است.',
    variants: [
      {
        id: 'timb-brown-42',
        label: 'قهوه‌ای تیره · سایز ۴۲',
        colorName: 'قهوه‌ای تیره',
        colorHex: '#3f2e26',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 42',
        price: 12900000,
        originalPrice: 14600000,
        stock: 5,
        image: chelseaBootsSvg,
      },
      {
        id: 'timb-black-43',
        label: 'مشکی · سایز ۴۳',
        colorName: 'مشکی',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز کفش',
        optionValue: 'EU 43',
        price: 12900000,
        stock: 4,
        image: chelseaBootsSvg,
      },
    ],
    specs: [
      { label: 'رویه', value: 'چرم طبیعی ضدآب با درزهای آب‌بندی‌شده' },
      { label: 'زیره', value: 'لاستیک طبیعی با آج عمیق' },
    ],
    faqs: [],
  },
  {
    id: 'massimo-tailored-blazer',
    title: 'کت تک و ست مجلسی ماسیمو دوتی مدل Slim Wool',
    englishModel: 'Massimo Dutti Slim Fit Wool Blazer',
    brandName: 'Massimo Dutti',
    originStore: 'شعبه Massimo Dutti استانبول',
    deliveryEstimate: 'تحویل ۷ تا ۱۰ روز کاری',
    categoryId: 'apparel',
    categoryLabel: 'پوشاک و پالتو',
    image: tailoredBlazerSvg,
    gallery: [tailoredBlazerSvg, tailoredCoatImg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کت مجلسی دوخت ایتالیایی با پارچه پشم مرینوس و تن‌خور دقیق از برند لوکس ماسیمو دوتی ترکیه.',
    fullDescription:
      'این کت تک با یقه انگلیسی کلاسیک، دکمه‌های شاخ طبیعی و دوخت ظریف آستر، برای مراسم رسمی و جلسات کاری طراحی شده است.',
    variants: [
      {
        id: 'md-navy-50',
        label: 'سرمه‌ای تیره · سایز ۵۰',
        colorName: 'سرمه‌ای تیره',
        colorHex: '#1e293b',
        optionGroupLabel: 'سایز کت',
        optionValue: 'EU 50 (L)',
        price: 14500000,
        originalPrice: 16800000,
        stock: 3,
        image: tailoredBlazerSvg,
      },
      {
        id: 'md-slate-48',
        label: 'ذغالی · سایز ۴۸',
        colorName: 'ذغالی',
        colorHex: '#0f172a',
        optionGroupLabel: 'سایز کت',
        optionValue: 'EU 48 (M)',
        price: 14500000,
        stock: 5,
        image: tailoredBlazerSvg,
      },
    ],
    specs: [
      { label: 'الیاف', value: '۱۰۰٪ پشم مرینوس تنفس‌پذیر' },
      { label: 'آستر', value: 'ویسکوز ابریشمی ضدالکتریسیته' },
    ],
    faqs: [],
  },
  {
    id: 'fossil-minimal-watch',
    title: 'ساعت مچی کلاسیک فسیل مدل Minimalist Leather',
    englishModel: 'Fossil Minimalist 42mm Watch',
    brandName: 'Fossil TR',
    originStore: 'نمایندگی رسمی ساعت ترکیه',
    deliveryEstimate: 'ارسال با جعبه پلمپ · ۶ تا ۹ روز کاری',
    categoryId: 'accessories',
    categoryLabel: 'ساعت و اکسسوری',
    image: classicWatchSvg,
    gallery: [classicWatchSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'ساعت مچی با قاب استیل ضدزنگ، صفحه مینیمال سرمه‌ای و بند چرم طبیعی قهوه‌ای.',
    fullDescription:
      'طراحی ظریف و باریک ساعت فسیل با موتور کوارتز دقیق و شیشه معدنی مقاوم در برابر خط‌وخش، مکمل شیک استایل رسمی و روزمره است.',
    variants: [
      {
        id: 'fossil-42-brown',
        label: 'بند چرم قهوه‌ای · صفحه تیره',
        colorName: 'قهوه‌ای و سرمه‌ای',
        colorHex: '#3f2e26',
        optionGroupLabel: 'قطر قاب',
        optionValue: '42mm · 5ATM Water Resistant',
        price: 7450000,
        originalPrice: 8500000,
        stock: 9,
        image: classicWatchSvg,
      },
    ],
    specs: [
      { label: 'موتور', value: 'کوارتز ژاپنی با دقت بالا' },
      { label: 'مقاومت آب', value: '۵ اتمسفر (مناسب استفاده روزمره)' },
    ],
    faqs: [],
  },
  {
    id: 'rayban-sunglasses-classic',
    title: 'عینک آفتابی ریبن مدل Club Heritage پلاریزه',
    englishModel: 'Ray-Ban Polarized Acetate Frame',
    brandName: 'Ray-Ban TR',
    originStore: 'نمایندگی رسمی اپتیک ترکیه',
    deliveryEstimate: 'ارسال با هاردکیس اصلی · ۶ تا ۹ روز کاری',
    categoryId: 'accessories',
    categoryLabel: 'ساعت و اکسسوری',
    image: designerSunglassesSvg,
    gallery: [designerSunglassesSvg],
    hasVariants: false,
    shortDescription:
      'عینک آفتابی اورجینال با فریم استات و فلز طلایی، عدسی شیشه‌ای ضدخش و محافظت UV400.',
    fullDescription:
      'عدسی‌های پلاریزه ریبن بازتاب نور آزاردهنده را حذف می‌کنند و همراه با هاردکیس چرمی، دستمال میکروفایبر و کارت اصالت از ترکیه ارسال می‌شوند.',
    variants: [
      {
        id: 'rb-tortoise-51',
        label: 'فریم لاک‌پشتی / طلایی',
        colorName: 'لاک‌پشتی و طلایی',
        colorHex: '#92400e',
        optionGroupLabel: 'سایز فریم',
        optionValue: '51mm · Polarized UV400',
        price: 8900000,
        stock: 6,
        image: designerSunglassesSvg,
      },
    ],
    specs: [
      { label: 'نوع عدسی', value: 'شیشه کریستال پلاریزه با فیلتر UV400' },
      { label: 'اقلام همراه', value: 'جعبه، کیس چرمی، دستمال و دفترچه برند' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
