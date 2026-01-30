
import React from 'react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    const phoneNumber = "9647704382836";
    const itemsList = items.map(item => `- ${item.name} (${item.quantity}x)`).join('\n');
    const message = encodeURIComponent(`مرحباً مطعم النكهة العربية في بغداد، أود تقديم طلب:\n\n${itemsList}\n\nالمجموع الكلي: ${total.toLocaleString()} دينار عراقي\n\nيرجى التواصل معي لتأكيد التوصيل المجاني.`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 left-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slideLeft">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-black text-gray-900">سلة الطلبات</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">😋</div>
              <p className="text-gray-500 text-lg">لم تختر أي طعام بعد!</p>
              <button 
                onClick={onClose}
                className="mt-6 px-8 py-3 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 transition-colors"
              >
                تصفح المنيو
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 items-center">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-orange-600 font-bold">{item.price.toLocaleString()} د.ع</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                    >
                      -
                    </button>
                    <span className="font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button 
                  onClick={() => onRemove(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600 font-medium">المجموع</span>
              <span className="text-lg font-black text-gray-900">{total.toLocaleString()} د.ع</span>
            </div>
            <div className="flex justify-between items-center mb-6 text-green-600 font-bold">
              <span>توصيل مجاني (داخل بغداد)</span>
              <span className="flex items-center gap-1">
                مجاني
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full py-4 bg-[#25D366] text-white rounded-2xl font-black text-lg shadow-xl shadow-green-100 hover:bg-[#1eb954] transition-all flex items-center justify-center gap-3"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.52c1.54.918 3.378 1.403 5.248 1.404h.006c5.462 0 9.907-4.445 9.91-9.909.002-2.646-1.03-5.133-2.906-7.01-1.875-1.875-4.361-2.903-7.006-2.903-5.463 0-9.909 4.446-9.911 9.91-.001 1.902.501 3.758 1.455 5.388l-1.026 3.743 3.83-1.003zm9.366-1.534c-.267-.134-1.58-.779-1.825-.869-.245-.089-.423-.134-.601.134-.178.268-.691.869-.846 1.048-.155.178-.311.2-.578.066-.267-.134-1.127-.416-2.146-1.326-.793-.707-1.328-1.58-1.484-1.848-.155-.267-.017-.412.117-.545.121-.12.267-.312.4-.468.134-.155.178-.267.267-.446.089-.178.044-.334-.022-.468-.067-.134-.601-1.449-.824-1.984-.217-.521-.439-.45-.601-.458l-.512-.006c-.178 0-.468.067-.712.334-.245.267-.935.914-.935 2.228 0 1.314.957 2.584 1.091 2.762.134.178 1.884 2.876 4.564 4.034.638.276 1.136.441 1.524.564.641.204 1.224.175 1.685.107.514-.077 1.58-.646 1.803-1.271.223-.624.223-1.159.155-1.271-.066-.113-.245-.178-.512-.312z"/>
              </svg>
              تأكيد الطلب واتساب
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
