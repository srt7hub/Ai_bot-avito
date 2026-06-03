import { FadeIn } from './FadeIn';
import { CheckCircle } from 'lucide-react';

export function CaseStudy() {
  return (
    <section className="py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <FadeIn>
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-[40px] md:text-[56px] leading-[1.05] font-semibold tracking-tight text-text-primary mb-6">
              Утром я проснулся и увидел новую бронь.
            </h2>
            <p className="text-xl md:text-2xl text-text-secondary leading-relaxed">
              Пока я спал, администратор сам ответил гостю, оформил бронирование и отправил инструкции на заселение.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="max-w-2xl mx-auto relative">
            <div className="bg-[#0D0D12] rounded-[1.5rem] md:rounded-[2rem] border border-border-subtle shadow-[0_30px_60px_rgba(0,0,0,0.15)] overflow-hidden relative z-10 aspect-[9/16] md:aspect-video flex items-center justify-center">
              <video 
                className="w-full h-full object-cover"
                controls
                playsInline
              >
                <source src="/v1.MP4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>

            <div className="mt-8 text-center flex justify-center">
              <div className="inline-flex items-center gap-2 bg-white border border-border-subtle rounded-full px-5 py-2.5 shadow-sm">
                <CheckCircle className="w-4 h-4 text-brand-blue" />
                <p className="text-text-primary font-medium text-[14px]">
                  Вся переписка прошла без участия владельца.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
