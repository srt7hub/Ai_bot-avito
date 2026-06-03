import { FadeIn } from './FadeIn';
import { Star } from 'lucide-react';

export function Insight() {
  return (
    <section className="py-24 md:py-40 bg-[#FAFAFA] border-y border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-[48px] md:text-[64px] font-semibold tracking-tight text-text-primary leading-[1.05]">
              Побеждает не всегда лучшая квартира.
            </h2>
          </div>
        </FadeIn>

        <div className="mt-20 max-w-4xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#FAFAFA]">
              {/* Ваше объявление */}
              <div className="bg-white border border-border-subtle rounded-3xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.03)] flex flex-col opacity-75">
                <div className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                  Ваше объявление
                </div>
                
                <div className="flex gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gray-200 overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=200&auto=format&fit=crop" alt="Ваша квартира" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex text-amber-400 mb-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm font-medium text-text-primary">Апартаменты в центре</span>
                  </div>
                </div>

                <div className="bg-[#F4F9FF] border border-[#DBEAFE] rounded-2xl p-4 mb-6 relative">
                  <div className="absolute -top-2 left-6 w-4 h-4 bg-[#F4F9FF] border-t border-l border-[#DBEAFE] transform rotate-45"></div>
                  <p className="text-sm text-text-primary relative z-10 font-medium">
                    "Здравствуйте. Можно заселиться после полуночи?"
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-border-subtle flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-amber-400 animate-pulse"></span>
                    <span className="text-sm font-medium text-text-primary">Ожидает ответа</span>
                  </div>
                  <span className="text-xs text-text-secondary font-medium">Прошло 3 минуты</span>
                </div>
              </div>

              {/* Конкурент */}
              <div className="bg-white border text-text-primary border-border-subtle rounded-3xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] flex flex-col relative z-10 transition-transform duration-500 hover:-translate-y-1">
                <div className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
                  Конкурент
                </div>
                
                <div className="flex gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gray-200 overflow-hidden shrink-0">
                    <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=200&auto=format&fit=crop" alt="Квартира конкурента" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="flex text-amber-400 mb-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <span className="text-sm font-medium text-text-primary">Студия с панорамными окнами</span>
                  </div>
                </div>

                <div className="bg-[#FAFAFA] border border-border-subtle rounded-2xl p-4 mb-6 relative">
                  <div className="absolute -top-2 left-6 w-4 h-4 bg-[#FAFAFA] border-t border-l border-border-subtle transform rotate-45"></div>
                  <p className="text-sm text-text-primary relative z-10 font-medium">
                    "Да, конечно. Заселение 24/7."
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-border-subtle flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    <span className="text-sm font-medium text-text-primary">Ответ отправлен</span>
                  </div>
                  <span className="text-xs text-text-secondary font-medium">Ответил за 20 сек</span>
                </div>
              </div>
            </div>
            
            <div className="mt-8 bg-red-50 border border-red-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_30px_rgba(239,68,68,0.08)]">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                   <span className="text-xl">❌</span>
                 </div>
                 <div>
                   <h3 className="text-xl md:text-2xl font-semibold text-red-600">Бронь подтверждена у конкурента</h3>
                 </div>
               </div>
               <div className="text-3xl md:text-4xl font-bold text-red-600 tracking-tight">
                 14 500 ₽
               </div>
            </div>

            <p className="text-xl md:text-2xl text-text-primary font-medium text-center mt-16 max-w-3xl mx-auto leading-relaxed">
              Большинство броней теряются не потому, что квартира хуже. <span className="text-brand-blue">Они теряются потому, что кто-то ответил быстрее.</span>
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
