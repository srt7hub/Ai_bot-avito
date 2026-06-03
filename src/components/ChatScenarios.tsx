import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function ChatScenarios() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const scenarios = [
    {
      title: 'Позднее заселение',
      icon: '🌙',
      image: '/posdno.png',
      description: 'Гость приезжает после полуночи и хочет понять, сможет ли попасть в квартиру без ожидания администратора.',
    },
    {
      title: 'Проверка дат',
      icon: '📅',
      image: '/svobodno.png',
      description: 'Уточнение доступности на конкретные числа и быстрый расчет стоимости проживания с переходом к брони.',
    },
    {
      title: 'Парковка возле дома',
      icon: '🚗',
      image: '/parkovka.png',
      description: 'Гость путешествует на машине и переживает, где сможет безопасно оставить автомобиль на ночь.',
    },
    {
      title: 'Вопрос по Wi-Fi',
      icon: '📶',
      image: '/wifi.png',
      description: 'Быстрый ответ на рутинный вопрос от уже заселившегося гостя, не отвлекая владельца от дел.',
    },
  ];

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % scenarios.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + scenarios.length) % scenarios.length);
  };

  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-[36px] md:text-[48px] leading-[1.05] font-semibold tracking-tight text-text-primary mb-6">
              Посмотрите, как администратор общается с гостями.
            </h2>
            <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
              Каждый день гости задают десятки похожих вопросов. Администратор отвечает за секунды и обращается к вам только тогда, когда действительно нужна ваша помощь.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="max-w-[420px] mx-auto flex flex-col items-center">
            
            {/* Interactive Slider Container */}
            <div 
              className="w-full relative touch-pan-y cursor-grab active:cursor-grabbing mb-8 md:mb-10 px-2"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div className="bg-[#FAFAFA] rounded-[3rem] p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.06)] border border-border-subtle inline-block w-full">
                <div className="bg-white rounded-[2.2rem] border-[8px] border-[#1e293b] shadow-inner overflow-hidden relative aspect-[9/19.5] w-full mx-auto select-none pointer-events-none">
                  {/* Notch / Dynamic Island */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[35%] h-[26px] bg-[#1e293b] rounded-b-2xl z-20" />
                  
                  {/* Cross-fading Images */}
                  <div className="w-full h-full relative bg-[#f8f9fa]">
                    {scenarios.map((scenario, i) => (
                      <img 
                        key={i}
                        src={scenario.image} 
                        alt={scenario.title}
                        className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-in-out ${
                          currentSlide === i ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                        draggable="false"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content area with fixed height to prevent jumping */}
            <div className="text-center px-4 w-full min-h-[140px] flex flex-col items-center">
              <div className="inline-flex items-center justify-center gap-2.5 mb-3 select-none">
                <span className="text-[22px]">{scenarios[currentSlide].icon}</span>
                <h3 className="text-[20px] md:text-[22px] font-semibold text-text-primary tracking-tight">{scenarios[currentSlide].title}</h3>
              </div>
              <p className="text-text-secondary text-[15px] md:text-[16px] leading-relaxed max-w-[340px] mx-auto select-none">
                {scenarios[currentSlide].description}
              </p>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <button 
                onClick={prevSlide}
                className="w-12 h-12 rounded-full flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-secondary transition-colors focus:outline-none outline-none"
                aria-label="Предыдущий слайд"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <div className="flex items-center gap-3">
                {scenarios.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentSlide(i)}
                    className={`rounded-full transition-all duration-300 ease-out p-1 focus:outline-none`}
                    aria-label={`Перейти к слайду ${i + 1}`}
                  >
                     <div className={`rounded-full transition-all duration-300 ${
                        currentSlide === i 
                        ? 'w-2.5 h-2.5 bg-text-primary' 
                        : 'w-2 h-2 bg-border-subtle hover:bg-text-secondary'
                     }`} />
                  </button>
                ))}
              </div>

              <button 
                onClick={nextSlide}
                className="w-12 h-12 rounded-full flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface-secondary transition-colors focus:outline-none outline-none"
                aria-label="Следующий слайд"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

          </div>
        </FadeIn>

      </div>
    </section>
  );
}
