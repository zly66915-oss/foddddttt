
import React from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  scrollToMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart, scrollToMenu }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 space-x-reverse">
          <div className="bg-orange-500 p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <span className="text-2xl font-black text-gray-800 tracking-tight">النكهة العربية</span>
        </div>

        <nav className="hidden md:flex space-x-8 space-x-reverse text-gray-600 font-medium">
          <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-orange-500 transition-colors">الرئيسية</button>
          <button onClick={scrollToMenu} className="hover:text-orange-500 transition-colors">المنيو</button>
          <a href="#" className="hover:text-orange-500 transition-colors">عن المطعم</a>
          <a href="#" className="hover:text-orange-500 transition-colors">اتصل بنا</a>
        </nav>

        <button 
          onClick={onOpenCart}
          className="relative p-2 bg-gray-100 rounded-full hover:bg-orange-50 transition-colors group"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700 group-hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
