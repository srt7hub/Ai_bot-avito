import { ArrowRight } from 'lucide-react';
import { FadeIn } from './FadeIn';

export function FinalCTA() {
  return (
    <section className="py-32 md:py-48 bg-text-primary text-white text-center relative overflow-hidden">
      {/* Subtle visual flair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-blue/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
        <FadeIn>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-8">
            Брони приходят. <span className="text-white/50">Телефон молчит.</span>
          </h2>
          <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-12">
            Посмотрите, как ИИ-администратор будет работать на ваших объявлениях.
          </p>
          
          <a
            href="#demo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-blue px-8 py-4 text-lg font-medium text-white shadow-lg shadow-brand-blue/30 transition-all hover:bg-[#2563EB] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 hover:-translate-y-1"
          >
            Записаться на демонстрацию
            <ArrowRight className="h-5 w-5" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
