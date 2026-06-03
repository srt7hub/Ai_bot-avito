import { Play, CheckCircle } from 'lucide-react';
import React, { useState, useRef } from 'react';
import { FadeIn } from './FadeIn';

export function Demo() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('https://formspree.io/f/xdkoqgkz', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  function handleVideoClick() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setVideoPlaying(true);
    } else {
      video.pause();
      setVideoPlaying(false);
    }
  }

  return (
    <section id="demo" className="py-24 md:py-40 bg-white border-t border-border-subtle relative overflow-hidden">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <FadeIn>
            <h2 className="text-[40px] md:text-[56px] leading-[1.05] font-semibold tracking-tight text-text-primary mb-6">
              Посмотрите, как это работает на ваших квартирах.
            </h2>
            <p className="text-xl text-text-secondary mb-12">
              Оставьте заявку, и мы покажем, как система будет общаться с вашими гостями.
            </p>

            {status === 'success' ? (
              <div className="max-w-md bg-white p-8 md:p-10 rounded-[2rem] border border-border-subtle shadow-[0_20px_50px_rgba(0,0,0,0.08)] flex flex-col items-center text-center gap-4">
                <CheckCircle className="w-14 h-14 text-green-500" />
                <h3 className="text-2xl font-semibold text-text-primary">Заявка отправлена!</h3>
                <p className="text-text-secondary">Мы свяжемся с вами в течение нескольких часов и покажем демо на ваших объектах.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 max-w-md bg-white p-8 md:p-10 rounded-[2rem] border border-border-subtle shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold tracking-wide text-text-primary mb-2 uppercase">Имя</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-5 py-4 rounded-xl border border-border-subtle bg-[#FAFAFA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                    placeholder="Иван Иванов"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold tracking-wide text-text-primary mb-2 uppercase">Телефон</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-5 py-4 rounded-xl border border-border-subtle bg-[#FAFAFA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
                    placeholder="+7 (999) 000-00-00"
                  />
                </div>
                <div>
                  <label htmlFor="apts" className="block text-sm font-semibold tracking-wide text-text-primary mb-2 uppercase">Квартиры</label>
                  <select
                    id="apts"
                    name="apartments"
                    required
                    className="w-full px-5 py-4 rounded-xl border border-border-subtle bg-[#FAFAFA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all appearance-none"
                  >
                    <option value="">Выберите количество</option>
                    <option value="1-5">1–5 объектов</option>
                    <option value="6-20">6–20 объектов</option>
                    <option value="21+">21 и более</option>
                  </select>
                </div>
                {status === 'error' && (
                  <p className="text-sm text-red-500">Ошибка отправки. Попробуйте ещё раз или напишите нам напрямую.</p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full mt-4 rounded-xl bg-text-primary px-8 py-5 text-base font-medium text-white transition-all hover:bg-black shadow-lg shadow-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-text-primary focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Отправка...' : 'Получить демо'}
                </button>
              </form>
            )}
          </FadeIn>

          <FadeIn delay={0.2}>
            <div
              className="relative aspect-video rounded-3xl bg-gray-900 overflow-hidden shadow-2xl cursor-pointer border border-border-subtle ring-1 ring-white/10 group"
              onClick={handleVideoClick}
            >
              <video
                ref={videoRef}
                src="/v1.MP4"
                className="absolute inset-0 w-full h-full object-cover"
                playsInline
                onEnded={() => setVideoPlaying(false)}
              />
              {!videoPlaying && (
                <>
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-brand-blue">
                        <Play className="w-6 h-6 ml-1" />
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white font-medium drop-shadow-md">
                    Смотреть демо (01:20)
                  </div>
                </>
              )}
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
