import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

// Lowest to highest. The last step is the cream of the next section, so it leads straight into it.
const STEPS = [
  { color: 'bg-[#26201b] text-[#f5f0e8]', height: 0.46, width: '80%' },
  { color: 'bg-[#4f2a1b] text-[#f5f0e8]', height: 0.595, width: '85%' },
  { color: 'bg-[#8a3820] text-[#fbf3e8]', height: 0.73, width: '90%' },
  { color: 'bg-[#d6bc96] text-[#161311]', height: 0.865, width: '95%' },
  { color: 'bg-[#f5f0e8] text-[#161311]', height: 1, width: '100%' },
];

/** Rises into place once, when it comes on screen. */
function Step({ item, step, idx }) {
  const markerRef = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setShown(true);
    });
    observer.observe(markerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li style={{ '--height': step.height, '--width': step.width, '--wait': `${idx * 140}ms` }} className="relative w-(--width) lg:w-auto">
      {/* What triggers it. Outside the part that starts out clipped, which would never count as visible. */}
      <span ref={markerRef} aria-hidden="true" className="absolute left-0 top-1/3 lg:top-auto lg:bottom-32 w-px h-px" />
      <div
        className={`lg:min-h-[calc((100svh-6rem)*var(--height))] flex flex-col justify-between gap-6 p-6 rounded-tr-2xl lg:rounded-tl-2xl ${
          idx === STEPS.length - 1 ? '' : 'lg:rounded-tr-none'
        } motion-safe:transition-[clip-path] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:lg:delay-(--wait) motion-reduce:[clip-path:none]! ${
          shown ? '[clip-path:inset(0)]' : '[clip-path:inset(0_100%_0_0)] lg:[clip-path:inset(100%_0_0_0)]'
        } ${step.color}`}
      >
        <div>
          <p className="text-base font-medium opacity-80">{item.date}</p>
          <h3 className="mt-1.5 font-display text-3xl xl:text-4xl font-bold leading-none text-balance">{item.title}</h3>
          <p className="mt-3 text-base leading-normal opacity-90">{item.text}</p>
        </div>
        <p>
          <span className="block font-display text-5xl xl:text-6xl font-bold leading-none">{item.figure}</span>
          <span className="block mt-1 text-sm opacity-80">{item.figureLabel}</span>
        </p>
      </div>
    </li>
  );
}

export default function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" data-tone="dark" className="bg-[#12100e] text-[#f5f0e8] pt-24">
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* On wide screens the heading sits in the space above the lower steps */}
        <div className="mb-10 lg:mb-0 lg:absolute lg:w-[36%]">
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">MILESTONES</h2>
          <p className="mt-2 text-lg leading-snug text-white/75 max-w-72">
            From first lecture to live products, in fifteen months.
          </p>
        </div>

        <ol className="grid lg:grid-cols-5 lg:items-end">
          {experience.map((item, idx) => (
            <Step key={item.date} item={item} step={STEPS[idx]} idx={idx} />
          ))}
        </ol>
      </div>
    </section>
  );
}
