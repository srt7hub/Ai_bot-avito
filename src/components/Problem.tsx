import { Bed, Utensils, Car, CalendarSync } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Problem() {
  const scenarios = [
    {
      icon: <Bed className="h-5 w-5" />,
      title: 'Ночь',
      desc: 'Гость готов бронировать. Вы спите.',
      time: '03:15'
    },
    {
      icon: <Utensils className="h-5 w-5" />,
      title: 'Ужин с семьей',
      desc: 'Потенциальный гость ждет ответ. Телефон снова на столе.',
      time: '19:40'
    },
    {
      icon: <Car className="h-5 w-5" />,
      title: 'За рулем',
      desc: 'Новый запрос на бронирование. Нужно отвечать сейчас.',
      time: '12:00'
    },
    {
      icon: <CalendarSync className="h-5 w-5" />,
      title: 'Выходной',
      desc: 'Конкурент ответил первым. Бронь ушла.',
      time: '14:30'
    },
  ];

  return (
    <section className="py-24 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="max-w-3xl">
            <h2 className="text-[48px] md:text-[56px] leading-[1.05] font-semibold tracking-tight text-text-primary">
              Посуточный бизнес никогда не отпускает?
            </h2>
          </div>
        </FadeIn>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {scenarios.map((scenario, index) => (
            <FadeIn key={index} delay={index * 0.1} className="h-full">
              <div className="relative h-full flex flex-col group bg-white border border-border-subtle p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center text-text-secondary group-hover:bg-[#F4F9FF] group-hover:text-brand-blue transition-colors">
                    {scenario.icon}
                  </div>
                  <span className="text-xs font-semibold text-text-primary bg-surface-secondary px-2 py-1 rounded-md">
                    {scenario.time}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-text-primary mb-3">
                  {scenario.title}
                </h3>
                <p className="text-text-secondary leading-relaxed flex-grow">
                  {scenario.desc}
                </p>
                {/* Red dot indicator */}
                <div className="absolute top-8 right-8 w-2 h-2 rounded-full bg-red-500 group-hover:scale-125 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75"></div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.4} className="mt-20 max-w-2xl">
          <p className="text-2xl md:text-3xl font-medium text-text-primary leading-tight">
            Иногда одной минуты достаточно, <span className="text-red-500 font-semibold">чтобы потерять бронь.</span>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
