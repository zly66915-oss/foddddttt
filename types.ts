
export type Category = 'مقبلات' | 'قوزي ومشويات' | 'بيتزا' | 'برجر' | 'كنتاكي ودجاج' | 'معجنات' | 'باستا' | 'حلويات' | 'مشروبات';

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number; // السعر بالدينار العراقي
  category: Category;
  image: string;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
