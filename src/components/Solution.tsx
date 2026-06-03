import { CheckCircle, Clock, MoonStar, ShieldAlert } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function Solution() {
  const results = [
    {
      icon: <Clock className="h-6 w-6 text-text-primary" />,
      title: 'Отвечает за секунды',
    },
    {
      icon: <MoonStar className="h-6 w-6 text-text-primary" />,
      title: 'Работает даже ночью',
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-text-primary" />,
      title: 'Подключает вас только\nв сложных ситуациях',
    },
  ];

  return (
    <section className="py-24 md:py-40 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <div className="max-w-xl pr-8 md:pr-0">
            <FadeIn>
              <h2 className="text-[40px] md:text-[56px] leading-[1.05] font-semibold tracking-tight text-text-primary mb-6">
                Поэтому гости больше не ждут ответа.
              </h2>
              <p className="text-xl text-text-secondary leading-relaxed">
                Виртуальный администратор отвечает на вопросы гостей, помогает с бронированием и обращается к вам только тогда, когда действительно нужна ваша помощь.
              </p>
            </FadeIn>
            
            <div className="space-y-6 mt-12 md:mt-16">
              {results.map((result, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-full bg-surface-secondary flex items-center justify-center flex-shrink-0 text-text-primary">
                      {result.icon}
                    </div>
                    <span className="text-xl font-medium text-text-primary whitespace-pre-line leading-snug">
                      {result.title}
                    </span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn delay={0.3} className="relative z-10 w-full max-w-[500px] mx-auto lg:ml-auto lg:mr-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#F4F9FF] to-white rounded-[3rem] transform rotate-3 scale-105 -z-10" />
            
            <div className="relative bg-white rounded-[2rem] border border-border-subtle shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-6 md:p-8 flex flex-col h-full z-20">
              
              <div className="flex justify-between items-center border-b border-border-subtle pb-3 mb-4">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
                     A
                   </div>
                   <div>
                     <p className="text-sm font-semibold text-text-primary">Администратор</p>
                     <p className="text-[11px] text-green-500 font-medium tracking-wide uppercase flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>В сети</p>
                   </div>
                 </div>
                 <div className="text-xs text-text-secondary font-medium">
                   14:02
                 </div>
              </div>

              <div className="space-y-4 flex-grow">
                
                {/* Guest Message */}
                <div className="flex flex-col gap-1.5 max-w-[85%]">
                  <span className="text-[11px] font-semibold text-text-secondary ml-2 uppercase tracking-wider">Елена</span>
                  <div className="bg-[#FAFAFA] border border-border-subtle p-4 rounded-2xl rounded-tl-none text-[14px] text-text-primary leading-relaxed">
                    Добрый день! Подскажите, есть ли в спальне блэкаут шторы? Ребенку нужно спать днем.
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex flex-col gap-1 max-w-[85%] ml-auto items-end">
                  <div className="bg-[#F4F9FF] border border-[#DBEAFE] text-[#1e40af] p-4 rounded-2xl rounded-tr-none text-[14px] relative shadow-sm leading-relaxed">
                    Здравствуйте, Елена! Да, на окнах плотные шторы блэкаут.
                    <br/><br/>
                    А в 5 минутах пешком — отличный зеленый парк для прогулок. Оформить бронь на эти даты?
                  </div>
                </div>

                {/* Guest Reply */}
                <div className="flex flex-col gap-1.5 max-w-[85%]">
                   <span className="text-[11px] font-semibold text-text-secondary ml-2 uppercase tracking-wider">Елена</span>
                  <div className="bg-[#FAFAFA] border border-border-subtle p-4 rounded-2xl rounded-tl-none text-[14px] text-text-primary leading-relaxed">
                    Отлично, бронирую!
                  </div>
                </div>

              </div>
              
              <div className="mt-5 pt-4 border-t border-dashed border-border-subtle flex justify-center">
                  <div className="flex items-center gap-2 text-[#166534] bg-[#F0FDF4] border border-[#DCFCE7] px-5 py-3 rounded-full font-medium text-sm shadow-sm">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span>Бронирование подтверждено</span>
                  </div>
              </div>

            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
