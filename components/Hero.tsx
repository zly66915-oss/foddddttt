
import React from 'react';

interface HeroProps {
  onOrderClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOrderClick }) => {
  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#fffcf9] arabesque-pattern">
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-orange-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] bg-yellow-100 rounded-full blur-3xl opacity-50"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-0 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-right z-10">
            <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-1.5 text-sm font-bold text-orange-600 mb-8 shadow-sm">
              <span className="flex h-3 w-3 rounded-full bg-orange-500 mr-2 ml-2 animate-ping"></span>
              توصيل مجاني في بغداد وكافة مناطق العراق
            </div>
            <h1 className="text-5xl font-black tracking-tight text-gray-900 sm:text-7xl leading-[1.1] mb-6">
              أفخر مطاعم <br/><span className="gradient-text">العراق وبغداد</span> <br />
              بين يديك
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-xl">
              من القوزي العراقي الملكي إلى أشهى أنواع البيتزا والبرجر والكنتاكي. نجمع لك كل ما تحب في مكان واحد بجودة عالمية.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOrderClick}
                className="group relative inline-flex items-center justify-center rounded-2xl bg-orange-600 px-10 py-4 text-center font-black text-white hover:bg-orange-700 transition-all shadow-2xl shadow-orange-200 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  اطلب الآن
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </button>
              <button onClick={onOrderClick} className="inline-block rounded-2xl border-2 border-orange-100 bg-white px-10 py-4 text-center font-black text-orange-600 hover:bg-orange-50 transition-all">
                استعراض المنيو
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3 space-x-reverse">
                {[1, 2, 3, 4].map((n) => (
                  <img key={n} src={`https://i.pravatar.cc/100?img=${n + 25}`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" alt="عميل" />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-black text-gray-900">+1000 طلب يومياً في بغداد</div>
                <div className="text-gray-500 font-medium">★★★★★ 4.9 تقييم العملاء</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="animate-float relative z-10">
              <img
                className="w-full h-auto drop-shadow-[0_35px_35px_rgba(249,115,22,0.3)] rounded-[3rem] object-cover"
                src="https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80"
                alt="مشاوي عربية فاخرة"
              />
            </div>
            {/* Floating badges */}
            <div className="absolute -top-6 -left-6 glass-card p-4 rounded-3xl shadow-xl animate-float z-20 hidden sm:block" style={{animationDelay: '-1s'}}>
              <span className="text-3xl mb-2 block">🇮🇶</span>
              <div className="font-black text-orange-600">طعم عراقي أصيل</div>
            </div>
            <div className="absolute -bottom-10 -right-6 glass-card p-4 rounded-3xl shadow-xl animate-float z-20 hidden sm:block" style={{animationDelay: '-2s'}}>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <div className="font-black text-gray-800">توصيل برق لبغداد</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
