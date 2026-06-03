/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Insight } from './components/Insight';
import { Solution } from './components/Solution';
import { Trust } from './components/Trust';
import { CaseStudy } from './components/CaseStudy';
import { ChatScenarios } from './components/ChatScenarios';
import { Demo } from './components/Demo';
import { FinalCTA } from './components/FinalCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-primary selection:bg-brand-blue selection:text-white pb-safe">
      <Hero />
      <Problem />
      <Insight />
      <Solution />
      <Trust />
      <CaseStudy />
      <ChatScenarios />
      <Demo />
      <FinalCTA />
      
      <footer className="px-6 lg:px-16 py-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] uppercase tracking-[0.2em] font-bold text-[#9CA3AF] bg-white">
        <div className="text-center md:text-left">© {new Date().getFullYear()} AI ADMIN — ПРЕМИАЛЬНЫЙ СЕРВИС ДЛЯ ПОСУТОЧНОГО БИЗНЕСА</div>
        <div className="flex gap-8">
          <span>Designed for Freedom</span>
          <span>Made by Tamyan</span>
        </div>
      </footer>
    </div>
  );
}
