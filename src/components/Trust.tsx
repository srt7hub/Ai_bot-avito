import { FadeIn } from './FadeIn';

export function Trust() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          
          <div className="lg:w-[380px] shrink-0 w-full mx-auto lg:mx-0">
            <FadeIn>
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] w-full bg-[#FAFAFA] border border-border-subtle shadow-sm transform transition-transform duration-700 hover:scale-[1.01]">
                <img
                   src="/s1.jpg"
                   alt="Тамьян"
                   className="w-full h-full object-cover grayscale-[0.2]"
                />
              </div>
              <div className="mt-4 bg-[#FAFAFA] border border-border-subtle rounded-2xl px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="text-text-primary font-bold text-lg tracking-tight">Тамьян</p>
                  <p className="text-[12px] font-semibold text-text-secondary uppercase tracking-widest mt-0.5">Основатель</p>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="flex-1 flex flex-col justify-center lg:pt-4">
            <FadeIn delay={0.1}>
              <h2 className="text-[32px] md:text-[44px] leading-[1.1] font-semibold tracking-tight text-text-primary mb-8">
                Этот продукт появился из реального опыта управления квартирами.
              </h2>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="space-y-4 text-text-secondary text-[17px] md:text-[19px] leading-relaxed font-medium">
                <p>
                  После Флетшеринга и тысяч квартир с умными замками я снова начал заниматься посуточной арендой.
                </p>
                <p>
                  И заметил одну закономерность. Очень часто выигрывала не лучшая квартира. И не тот, кто больше платил площадке. <span className="text-text-primary font-semibold">Выигрывал тот, кто отвечал быстрее.</span>
                </p>
                <p>
                  Иногда ответ через несколько минут уже не помогал — гость успевал забронировать квартиру у конкурента.
                </p>
                <p>
                  Поэтому мы решили создать администратора, который отвечает мгновенно и работает круглосуточно.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-10 lg:mt-12 flex flex-col sm:flex-row gap-8 sm:gap-6 pt-8 border-t border-border-subtle/50">
                 <div className="flex-1">
                    <div className="text-[28px] md:text-[32px] font-semibold tracking-tight text-text-primary mb-2">25 000+</div>
                    <div className="text-[14px] font-medium text-text-secondary leading-snug">квартир оснащены умными замками</div>
                 </div>
                 
                 <div className="flex-1">
                    <div className="text-[28px] md:text-[32px] font-semibold tracking-tight text-text-primary mb-2">10+ лет</div>
                    <div className="text-[14px] font-medium text-text-secondary leading-snug">на рынке краткосрочной аренды</div>
                 </div>
                 
                 <div className="flex-[1.2]">
                    <div className="text-[28px] md:text-[32px] font-semibold tracking-tight text-text-primary mb-2">Сегодня</div>
                    <div className="text-[14px] font-medium text-text-secondary leading-snug">сам управляет квартирами и использует систему ежедневно</div>
                 </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
