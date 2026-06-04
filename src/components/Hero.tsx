import { FadeIn } from './FadeIn';

export function Hero() {
  return (
    <section className="relative pt-8 pb-20 md:pt-12 md:pb-32 overflow-hidden bg-surface-primary">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20 flex justify-between items-center mb-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-blue rounded-lg"></div>
          <span className="text-xl font-semibold tracking-tight text-text-primary">AIdmin</span>
        </div>
        <div className="hidden md:flex gap-10 text-sm font-medium text-text-secondary">
          <a href="#" className="hover:text-text-primary transition-colors">Продукт</a>
          <a href="#how-it-works" className="hover:text-text-primary transition-colors">Как это работает</a>
          <a href="#" className="hover:text-text-primary transition-colors">О нас</a>
        </div>
        <button className="px-6 py-2.5 bg-text-primary text-white rounded-full text-sm font-medium hover:bg-black transition-colors">
          Записаться на демо
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        <div className="flex flex-col justify-center pr-12 pb-12">
          <FadeIn>
            <div className="inline-flex items-center px-3 py-1 bg-surface-secondary border border-brand-blue-light rounded-full text-brand-blue text-xs font-semibold mb-6 uppercase tracking-wider">
              Для владельцев посуточных квартир/апартаментов/домов/глемпингов
            </div>
            <h1 className="text-[40px] md:text-[56px] leading-[1.05] font-semibold tracking-tight mb-8 text-text-primary">
              Виртуальный администратор для посуточной аренды
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl text-text-secondary leading-relaxed mb-10 max-w-[440px]">
              Отвечает гостям 24/7, консультирует по квартирам и помогает не терять брони, пока вы занимаетесь своими делами.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#demo"
                className="px-8 py-4 bg-brand-blue text-white rounded-xl text-lg font-medium shadow-lg shadow-blue-200 hover:bg-[#2563EB] transition-colors"
              >
                Посмотреть демо
              </a>
            </div>
            
            <div className="mt-16 flex items-center gap-6 border-t border-border-subtle pt-8">
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-200"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-300 text-[10px] flex items-center justify-center font-bold text-gray-500">+1k</div>
              </div>
              <p className="text-sm text-text-secondary leading-snug">
                <span className="font-semibold text-text-primary">Создан основателем Флетшеринга</span> и одним из первых<br />популяризаторов бесконтактного заселения в России.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* Hero UI Mockup */}
        <FadeIn delay={0.4} className="relative flex items-center justify-center">
          <div className="absolute w-[120%] h-[120%] bg-surface-secondary rounded-full -right-1/4 top-1/2 -translate-y-1/2 -z-10"></div>
          <div className="w-full max-w-[400px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-border-subtle overflow-hidden flex flex-col p-6 gap-6 relative">
            <div className="flex justify-between items-center border-b border-[#F3F4F6] pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                  AI
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">ИИ-Администратор</p>
                  <p className="text-[11px] text-green-500 font-medium">● В сети и отвечает</p>
                </div>
              </div>
              <div className="text-xs text-text-secondary">
                02:30 Ночи
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="self-start flex flex-col items-start gap-0.5 max-w-[80%]">
                <div className="bg-[#F3F4F6] p-3 rounded-2xl rounded-tl-none text-xs leading-snug text-text-primary">
                  Добрый вечер! Мы поздно прилетаем в город, около 3 ночи. Возможно ли заселиться в это время? И как происходит передача ключей?
                </div>
                <span className="text-[10px] text-text-secondary px-1">02:28</span>
              </div>
              <div className="self-end flex flex-col items-end gap-0.5 max-w-[80%]">
                <div className="bg-brand-blue-light text-[#1e40af] p-3 rounded-2xl rounded-tr-none text-xs leading-snug">
                  Здравствуйте, Алексей! Да, конечно. У нас реализовано бесконтактное заселение 24/7.
                </div>
                <span className="text-[10px] text-text-secondary px-1">02:28</span>
              </div>
              <div className="self-end flex flex-col items-end gap-0.5 max-w-[80%]">
                <div className="bg-brand-blue-light text-[#1e40af] p-3 rounded-2xl rounded-tr-none text-xs leading-snug">
                  За день до заезда вы получите подробную инструкцию и код от умного замка. Подтвердить бронирование?
                </div>
                <span className="text-[10px] text-text-secondary px-1">02:29</span>
              </div>
              <div className="self-start flex flex-col items-start gap-0.5 max-w-[80%]">
                <div className="bg-[#F3F4F6] p-3 rounded-2xl rounded-tl-none text-xs leading-snug text-text-primary">
                  Супер, забронировал!
                </div>
                <span className="text-[10px] text-text-secondary px-1">02:30</span>
              </div>
              <div className="self-end flex flex-col items-end gap-0.5 max-w-[80%]">
                <div className="bg-brand-blue text-white p-3 rounded-2xl rounded-tr-none text-xs leading-snug font-medium shadow-md shadow-blue-100">
                  Отлично! Ваша бронь подтверждена. Код от замка и инструкция придут за час до заезда. Приятного отдыха! 🌙
                </div>
                <span className="text-[10px] text-text-secondary px-1">02:30</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-dashed border-border-subtle flex items-center justify-between">
              <span className="text-[11px] text-text-secondary font-medium uppercase tracking-widest">
                Статус владельца
              </span>
              <span className="text-[11px] font-bold text-text-primary flex items-center gap-1.5">
                <span className="w-2 h-2 bg-indigo-400 rounded-full"></span> Глубокий сон
              </span>
            </div>
          </div>
          
          <div className="absolute -bottom-4 right-10 bg-white p-4 rounded-2xl shadow-xl border border-border-subtle flex flex-col gap-1 z-20">
            <p className="text-[10px] text-text-secondary uppercase tracking-tighter font-bold">Выручка за ночь</p>
            <p className="text-2xl font-semibold text-text-primary">+14,500 ₽</p>
            <p className="text-[10px] text-green-500">Бронирование №4821</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
