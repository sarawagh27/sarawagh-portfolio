import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function SkillsSection() {
  const { skillsMarqueeRow1, skillsMarqueeRow2, skillCategories } = portfolioData;
  const [selectedId, setSelectedId] = useState(skillCategories[0].id);
  const [isPaused, setIsPaused] = useState(false);

  const activeCategory =
    skillCategories.find((c) => c.id === selectedId) ?? skillCategories[0];

  const renderMarqueeItems = (items) =>
    // Four copies: the loop slides by two, so the rest always covers a wide screen.
    [...items, ...items, ...items, ...items].map((item, idx) => (
      <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-6 pr-6">
        <span
          className={`font-display text-5xl sm:text-7xl font-bold tracking-tight ${
            item.outlined ? 'text-stroke-dark' : 'text-[#161311]'
          }`}
        >
          {item.label}
        </span>
        <span className="w-2.5 h-2.5 rounded-full bg-[#b8a58b]" aria-hidden="true" />
      </span>
    ));

  return (
    <section id="skills" data-tone="light" className="relative bg-[#f5f0e8] text-[#161311] py-24 lg:pb-12 overflow-hidden">
      <div className="absolute inset-0 bg-arch-grid-light pointer-events-none opacity-70" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 mb-12 lg:mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-[#100e1b]/70 mb-1">
            Capabilities &amp; stack
          </p>
          <h2 className="font-display text-5xl sm:text-6xl font-bold tracking-tight">
            SKILLS
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-base leading-normal text-[#100e1b]/80 max-w-md">
            From the first interaction to the final deployment. Solid fundamentals and software
            built to stay dependable.
          </p>
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Play skills marquee' : 'Pause skills marquee'}
            className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#100e1b]/15 bg-white/80 hover:bg-white text-sm font-medium cursor-pointer transition-colors"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? 'Play' : 'Pause'}</span>
          </button>
        </div>
      </div>

      {/* Dual Marquee */}
      <div className="space-y-3 py-4 lg:py-2 select-none" aria-hidden="true">
        <div className="flex overflow-hidden">
          <div
            className={`flex shrink-0 items-center whitespace-nowrap animate-marquee-left ${
              isPaused ? 'marquee-paused' : ''
            }`}
          >
            {renderMarqueeItems(skillsMarqueeRow1)}
          </div>
        </div>
        <div className="flex overflow-hidden">
          <div
            className={`flex shrink-0 items-center whitespace-nowrap animate-marquee-right ${
              isPaused ? 'marquee-paused' : ''
            }`}
          >
            {renderMarqueeItems(skillsMarqueeRow2)}
          </div>
        </div>
      </div>

      {/* Interactive Category Selector */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 lg:mt-6 grid md:grid-cols-12 gap-8 items-start lg:items-stretch">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="md:col-span-5 flex flex-col divide-y divide-[#100e1b]/10 border-t border-b border-[#100e1b]/10"
        >
          {skillCategories.map((cat) => {
            const selected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setSelectedId(cat.id)}
                className={`py-4 lg:py-3 px-2 flex items-center justify-between text-left transition-colors cursor-pointer ${
                  selected ? 'text-[#100e1b]' : 'text-[#100e1b]/65 hover:text-[#100e1b]'
                }`}
              >
                <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {cat.title}
                </span>
                <span className="text-sm tabular-nums">{cat.count}</span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="md:col-span-7 rounded-3xl bg-[#181512] text-[#f5f0e8] p-7 sm:p-10 lg:p-7 shadow-xl"
        >
          <div className="flex items-center justify-between text-sm text-white/65 mb-5 lg:mb-3">
            <span className="font-display text-2xl font-bold text-[#f5f0e8]">{activeCategory.title}</span>
            <span className="tabular-nums">{activeCategory.count}</span>
          </div>
          <p className="text-lg leading-normal text-white/90 mb-8 lg:mb-5">
            {activeCategory.summary}
          </p>
          <div className="flex flex-wrap gap-2">
            {activeCategory.items.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-full bg-white/8 border border-white/10 text-sm font-medium text-[#e8d5c4]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
