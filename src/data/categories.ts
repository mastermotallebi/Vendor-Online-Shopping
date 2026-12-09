export type CategoryId =
  | 'all'
  | 'apparel'
  | 'footwear'
  | 'bags'
  | 'beauty'
  | 'accessories';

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
    description: 'نمایش تمام کالاهای منتخب برندهای خارجی قابل سفارش از ترکیه',
  },
  {
    id: 'apparel',
    title: 'پوشاک و پالتو',
    shortTitle: 'پوشاک',
    description: 'پالتو، کت‌وشلوار، هودی و استایل فصلی از برندهای ترک و اروپایی',
  },
  {
    id: 'footwear',
    title: 'کفش و کتانی',
    shortTitle: 'کفش',
    description: 'کتانی‌های رانینگ، کفش روزمره و بوت چرم اورجینال',
  },
  {
    id: 'bags',
    title: 'کیف و کوله‌پشتی',
    shortTitle: 'کیف',
    description: 'کیف دوشی چرم، کوله‌پشتی سفر و ساک دستی برندهای خارجی',
  },
  {
    id: 'beauty',
    title: 'عطر و مراقبت پوست',
    shortTitle: 'زیبایی',
    description: 'ادوپرفیوم‌های اورجینال و سرم‌های تخصصی پوست از سفورا ترکیه',
  },
  {
    id: 'accessories',
    title: 'ساعت و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'ساعت مچی کلاسیک، عینک آفتابی و اکسسوری‌های تکمیل استایل',
  },
];
