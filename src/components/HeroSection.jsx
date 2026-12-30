import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import LiquidOrbCanvas from './LiquidOrbCanvas';
import { portfolioData } from '../data/portfolioData';

const fade = (visible) =>
  `transition-opacity duration-500 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`;

export default function HeroSection() {
  const { profile } = portfolioData;
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const [stage, setStage] = useState({ scrolled: false, night: false, settled: false });
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: profile.timezone,
    });
    const update = () => setLocalTime(format.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, [profile.timezone]);

  useEffect(() => {
    const update = () => {
      const section = sectionRef.current;
      const distance = section.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / distance));
      progressRef.current = progress;
      const next = { scrolled: progress > 0.02, night: progress > 0.56, settled: progress > 0.95 };
      setStage((current) =>
        Object.keys(next).every((key) => next[key] === current[key]) ? current : next
      );
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-tone={stage.night ? 'dark' : 'light'}
      className="relative h-[480vh]"
    >
      <div
        className={`sticky top-0 h-svh overflow-hidden transition-colors duration-500 ${
          stage.night ? 'bg-[#1e1813] text-[#f7f2ea]' : 'bg-[#f0e2cc] text-[#161311]'
        }`}
      >
        <LiquidOrbCanvas scrollProgressRef={progressRef} />
        <h1 className="sr-only">
          {profile.name}. Engineering interfaces that feel alive.
        </h1>

        <div className="absolute inset-x-5 sm:inset-x-10 bottom-7 sm:bottom-9 grid items-end">
          <div
            className={`[grid-area:1/1] flex items-end justify-between gap-6 ${fade(!stage.settled)}`}
            aria-hidden={stage.settled}
          >
            <div className="text-base sm:text-xl leading-snug">
              <p className="font-semibold">{profile.role.split(' · ')[0]}</p>
              <p className="opacity-65">Based in {profile.location}</p>
            </div>
            <div className="flex items-center gap-5">
              <div className="text-right whitespace-nowrap text-base sm:text-xl leading-snug">
                <p className="font-semibold tabular-nums">{localTime}</p>
                <p className="opacity-65">Local time</p>
              </div>
              <a
                href="#work"
                aria-label="Skip to work"
                tabIndex={stage.scrolled ? -1 : 0}
                className={`hidden sm:flex w-12 h-12 rounded-full border border-current/25 items-center justify-center hover:bg-white/30 ${fade(!stage.scrolled)}`}
              >
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div
            className={`[grid-area:1/1] flex flex-col sm:flex-row sm:items-end justify-between gap-6 ${fade(stage.settled)}`}
            inert={!stage.settled}
          >
            <p className="text-lg sm:text-2xl leading-snug max-w-[30rem]">{profile.tagline}</p>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#work"
                className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#f7f2ea] text-[#161311] text-base font-medium hover:bg-white transition-colors"
              >
                See the work
                <span className="w-10 h-10 rounded-full bg-[#d6bc96] flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-6 h-14 rounded-full border border-white/30 text-base font-medium hover:bg-white/10 transition-colors"
              >
                Say hello
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
