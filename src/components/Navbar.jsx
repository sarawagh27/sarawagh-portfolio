import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const { profile, navLinks } = portfolioData;
  const [dark, setDark] = useState(false);
  const [onHero, setOnHero] = useState(true);

  // Follow the section under the bar; the hero changes its own data-tone partway through.
  useEffect(() => {
    const update = () => {
      const under = [...document.querySelectorAll('[data-tone]')].find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= 44 && bottom > 44;
      });
      if (!under) return;
      setDark(under.dataset.tone === 'dark');
      setOnHero(under.id === 'top');
    };
    const observer = new MutationObserver(update);
    observer.observe(document.getElementById('top'), { attributeFilter: ['data-tone'] });
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);

  const pill = `pointer-events-auto rounded-full backdrop-blur-md transition-colors duration-500 ${
    dark
      ? 'bg-[#12100e]/70 text-[#f7f2ea] ring-1 ring-white/10'
      : 'bg-[#fbf6ee]/60 text-[#161311] ring-1 ring-black/5'
  }`;

  return (
    <header className="fixed top-5 inset-x-0 z-50 px-5 sm:px-10 pointer-events-none">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center">
        {/* No pill behind the name, so it only shows over the hero, where nothing scrolls under it */}
        <a
          href="#top"
          inert={!onHero}
          className={`justify-self-start inline-flex items-center h-11 text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap transition duration-500 ${
            dark ? 'text-[#f7f2ea]' : 'text-[#161311]'
          } ${onHero ? 'pointer-events-auto' : 'opacity-0'}`}
        >
          {profile.name}
        </a>

        <nav aria-label="Primary navigation" className={`${pill} hidden md:flex items-center h-12 px-2`}>
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-2 rounded-full text-[15px] hover:bg-current/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <span className="md:hidden" />

        <a href="#contact" className={`${pill} justify-self-end inline-flex items-center gap-3 h-11 pl-4 pr-1.5 text-[15px] font-medium`}>
          Say hello
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-500 ${
              dark ? 'bg-[#f7f2ea] text-[#161311]' : 'bg-[#161311] text-[#f7f2ea]'
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </a>
      </div>
    </header>
  );
}
