
import React, { useState, useRef, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { MenuItem, CartItem } from './types';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddToCart = useCallback((item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleRemoveFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#fffcf9] font-['Cairo']">
      <Header 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)} 
        scrollToMenu={scrollToMenu}
      />
      
      <main>
        <Hero onOrderClick={scrollToMenu} />
        
        {/* Statistics Bar */}
        <div className="relative py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              {[
                { val: "150+", label: "طبق مميز", icon: "🍱" },
                { val: "30 د", label: "توصيل سريع", icon: "🚀" },
                { val: "15k", label: "عميل راضٍ", icon: "❤️" },
                { val: "مجاني", label: "توصيل لبغداد", icon: "🇮🇶" }
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-3xl font-black text-gray-900 mb-1">{stat.val}</div>
                  <div className="text-orange-500 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Menu ref={menuRef} onAddToCart={handleAddToCart} />

        {/* Testimonials */}
        <section className="py-24 bg-gray-900 text-white relative">
          <div className="absolute inset-0 arabesque-pattern opacity-5"></div>
          <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <h2 className="text-4xl font-black mb-16">قالوا عن <span className="text-orange-500">نكهتنا</span></h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "زيد الساعدي", review: "أطيب قوزي ممكن تاكله ببغداد، اللحم ذايب والتمن عنبر أصلي. التوصيل كان قبل الموعد.", role: "عميل دائم" },
                { name: "مريم الدليمي", review: "البيتزا والبرجر عندهم طعم ثاني، والمقبلات المشكلة فد شي خرافي. عاشت إيدكم.", role: "ناقدة طعام" },
                { name: "حيدر اللامي", review: "الموقع سهل جداً بالاستخدام والطلب يوصل حار وكأنك جالس بالمطعم. أنصح الكل يجربه.", role: "مصمم تقني" }
              ].map((t, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-lg p-8 rounded-[2.5rem] text-right border border-white/10 hover:bg-white/10 transition-all">
                  <div className="flex gap-1 text-orange-500 mb-4">{"★★★★★".split("").map((s, si) => <span key={si}>{s}</span>)}</div>
                  <p className="text-gray-300 italic mb-6 leading-relaxed">"{t.review}"</p>
                  <div className="flex items-center gap-4">
                    <img src={`https://i.pravatar.cc/100?img=${i + 22}`} className="w-12 h-12 rounded-full border-2 border-orange-500/50" alt="" />
                    <div>
                      <div className="font-black">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
      />

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-slideLeft { animation: slideLeft 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
}

export default App;
