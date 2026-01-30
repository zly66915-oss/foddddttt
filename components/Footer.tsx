
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 space-x-reverse mb-6">
              <div className="bg-orange-500 p-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <span className="text-2xl font-black tracking-tight">النكهة العربية</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              نحن نؤمن بأن الطعام الجيد هو مفتاح السعادة. شغفنا هو تقديم أفضل تجربة طعام عربية أصيلة لعملائنا بكل حب وإخلاص.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-orange-500 transition-colors">عن المطعم</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">المنيو</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">الوظائف</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6">تواصل معنا</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                بغداد، العراق
              </li>
              <li className="flex items-center gap-2 group">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.52c1.54.918 3.378 1.403 5.248 1.404h.006c5.462 0 9.907-4.445 9.91-9.909.002-2.646-1.03-5.133-2.906-7.01-1.875-1.875-4.361-2.903-7.006-2.903-5.463 0-9.909 4.446-9.911 9.91-.001 1.902.501 3.758 1.455 5.388l-1.026 3.743 3.83-1.003zm9.366-1.534c-.267-.134-1.58-.779-1.825-.869-.245-.089-.423-.134-.601.134-.178.268-.691.869-.846 1.048-.155.178-.311.2-.578.066-.267-.134-1.127-.416-2.146-1.326-.793-.707-1.328-1.58-1.484-1.848-.155-.267-.017-.412.117-.545.121-.12.267-.312.4-.468.134-.155.178-.267.267-.446.089-.178.044-.334-.022-.468-.067-.134-.601-1.449-.824-1.984-.217-.521-.439-.45-.601-.458l-.512-.006c-.178 0-.468.067-.712.334-.245.267-.935.914-.935 2.228 0 1.314.957 2.584 1.091 2.762.134.178 1.884 2.876 4.564 4.034.638.276 1.136.441 1.524.564.641.204 1.224.175 1.685.107.514-.077 1.58-.646 1.803-1.271.223-.624.223-1.159.155-1.271-.066-.113-.245-.178-.512-.312z"/>
                </svg>
                واتساب: 07704382836
              </li>
              <li className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                9200-12345
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مطعم النكهة العربية
        </div>
      </div>
    </footer>
  );
};

export default Footer;
