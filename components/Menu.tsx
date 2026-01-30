
import React, { useState, forwardRef } from 'react';
import { MenuItem, Category } from '../types';
import { MENU_ITEMS } from '../constants';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

const Menu = forwardRef<HTMLDivElement, MenuProps>(({ onAddToCart }, ref) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'الكل'>('الكل');

  const categories: (Category | 'الكل')[] = ['الكل', 'مقبلات', 'قوزي ومشويات', 'بيتزا', 'برجر', 'كنتاكي ودجاج', 'معجنات', 'باستا', 'حلويات', 'مشروبات'];

  const filteredItems = activeCategory === 'الكل' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'; // صورة افتراضية لطبق طعام شهي
  };

  return (
    <section ref={ref} className="py-24 bg-[#fffcf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 sm:text-5xl mb-6">قائمة الطعام الكاملة</h2>
          <div className="h-1.5 w-20 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                activeCategory === cat 
                  ? 'bg-orange-600 text-white shadow-lg' 
                  : 'bg-white text-gray-600 hover:bg-orange-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  onError={handleImageError}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                {item.isPopular && <span className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">الأكثر طلباً</span>}
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2 h-10">{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xl font-black text-orange-600">{item.price.toLocaleString()} <span className="text-xs">د.ع</span></span>
                <button onClick={() => onAddToCart(item)} className="p-3 bg-gray-900 text-white rounded-xl hover:bg-orange-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Menu;
