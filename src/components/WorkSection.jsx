import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileSpreadsheet, FileText, Folder, Image } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const THEMES = {
  cream: { card: 'bg-[#efe8dc] text-[#161311]', button: 'bg-[#161311] text-[#f5f0e8]' },
  rust: { card: 'bg-[#8a3820] text-[#fbf3e8]', button: 'bg-[#fbf3e8] text-[#161311]' },
  dark: { card: 'bg-[#211d19] text-[#f5f0e8]', button: 'bg-[#f5f0e8] text-[#161311]' },
  amber: { card: 'bg-[#f0b435] text-[#161311]', button: 'bg-[#161311] text-[#f5f0e8]' },
};

// Each file rests in its folder's row; `mess` is where it lies before sorting.
const FILES = [
  { name: 'budget_march.xlsx', Icon: FileSpreadsheet, folder: 'Finance', mess: 'translate(-60%, 210%) rotate(-9deg)' },
  { name: 'final_final.docx', Icon: FileText, folder: 'Resume', mess: 'translate(-15%, -110%) rotate(7deg)' },
  { name: 'report-copy.pdf', Icon: FileText, folder: 'Research', mess: 'translate(-85%, 90%) rotate(12deg)' },
  { name: 'IMG_2044.jpg', Icon: Image, folder: 'Personal', mess: 'translate(-70%, -230%) rotate(-6deg)' },
  { name: 'notes.txt', Icon: FileText, folder: 'Other', mess: 'translate(-20%, -130%) rotate(-14deg)' },
];

function FileSorter({ sorted }) {
  return (
    <ul
      aria-label="Example: messy files sorted into folders by content"
      className="h-full flex flex-col justify-center gap-3 px-6 py-8 sm:px-10 lg:pl-4"
    >
      {FILES.map((file, i) => (
        <li key={file.name} className="grid grid-cols-[2fr_3fr] items-center gap-3 sm:gap-5">
          <span
            className={`flex items-center gap-2.5 font-display text-2xl sm:text-3xl font-semibold text-[#d6bc96] transition-opacity duration-500 motion-reduce:transition-none ${
              sorted ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Folder className="w-5 h-5 shrink-0" aria-hidden="true" />
            {file.folder}
          </span>
          <span
            style={{
              transform: sorted ? 'none' : file.mess,
              transitionDelay: sorted ? `${250 + i * 90}ms` : '0ms',
            }}
            className="flex items-center gap-2.5 min-w-0 rounded-lg bg-[#f5f0e8] px-3 sm:px-4 py-3 text-sm sm:text-base font-medium text-[#161311] shadow-lg transition-transform duration-700 ease-out motion-reduce:transition-none"
          >
            <file.Icon className="w-4 h-4 shrink-0 text-[#8a3820]" aria-hidden="true" />
            <span className="truncate">{file.name}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

// Passage, definitions and modern version are Marginalia's own, from Jane Eyre.
const PASSAGES = [
  {
    before: '“Jane, I don’t like ',
    word: 'cavillers',
    after:
      ' or questioners; besides, there is something truly forbidding in a child taking up her elders in that manner. Be seated somewhere; and until you can speak pleasantly, remain silent.”',
    meaning: 'people who raise petty, fault-finding objections.',
    modern:
      '“Jane, I dislike children who argue or nitpick; besides, it is ugly for a child to talk back to her elders like that. Go sit somewhere, and stay quiet until you can speak politely.”',
  },
  {
    before: '…and, having drawn the red ',
    word: 'moreen',
    after: ' curtain nearly close, I was shrined in double retirement.',
    meaning: 'heavy ribbed woolen or cotton fabric used for curtains.',
  },
];

function MarginReader() {
  const [word, setWord] = useState('cavillers');
  const [modern, setModern] = useState(false);

  return (
    <div className="h-full pl-6 sm:pl-10 lg:pl-0 lg:pt-14">
      <div className="h-full flex flex-col rounded-tl-2xl bg-[#faf6ee] text-[#2a2320] font-(family-name:--font-reader) shadow-2xl px-5 py-6 sm:px-8 sm:py-7">
        <p className="text-lg italic font-medium mb-4">Jane Eyre</p>

        <div className="space-y-5">
          {PASSAGES.map((p) => {
            const showModern = modern && p.modern;
            const open = word === p.word && !showModern;
            return (
              <div key={p.word} className="grid last:max-sm:hidden gap-x-6 gap-y-2 xl:grid-cols-[1fr_10.5rem]">
                <p className="text-lg sm:text-xl leading-normal sm:leading-normal">
                  {showModern ? (
                    p.modern
                  ) : (
                    <>
                      {p.before}
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setWord(open ? null : p.word)}
                        className={`rounded px-0.5 underline decoration-dotted decoration-[#8a3820] underline-offset-4 cursor-pointer transition-colors ${
                          open ? 'bg-[#e6c6b8]' : 'hover:bg-[#f0dfd3]'
                        }`}
                      >
                        {p.word}
                      </button>
                      {p.after}
                    </>
                  )}
                </p>
                <p
                  aria-hidden={!open}
                  className={`text-base leading-snug xl:pt-1 transition duration-300 motion-reduce:transition-none ${
                    open ? 'opacity-100' : 'opacity-0 translate-y-1'
                  }`}
                >
                  <strong className="text-[#8a3820]">{p.word}:</strong> {p.meaning}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 font-sans">
          <div role="group" aria-label="Reading version" className="flex rounded-full bg-[#ece3d5] p-1">
            {[
              ['Original', false],
              ['Modern English', true],
            ].map(([label, value]) => (
              <button
                key={label}
                type="button"
                aria-pressed={modern === value}
                onClick={() => setModern(value)}
                className={`h-10 px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  modern === value ? 'bg-[#8a3820] text-[#fbf3e8]' : 'text-[#5a4d46] hover:text-[#161311]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-sm text-[#6b5f58]">Tap an underlined word</p>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project, isActive }) {
  if (project.visual === 'reader') return <MarginReader />;
  if (project.visual === 'sorter') return <FileSorter sorted={isActive} />;

  const motion = 'transition-transform duration-700 ease-out motion-reduce:transition-none';
  if (project.imageFit === 'whole') {
    return (
      <div className="h-full flex items-center justify-center px-6 pb-8 sm:px-10 lg:py-8 lg:pl-0">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          draggable={false}
          className={`w-full h-auto rounded-2xl shadow-2xl ${motion} ${isActive ? '-rotate-3' : 'rotate-0'}`}
        />
      </div>
    );
  }

  // Oversized on purpose: the screenshot runs off the card's right and bottom edges.
  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      loading="lazy"
      draggable={false}
      className={`absolute left-6 top-0 h-full w-[120%] max-w-none object-cover object-left-top rounded-tl-2xl shadow-2xl sm:left-10 lg:left-0 lg:top-14 lg:w-auto ${motion} ${
        isActive ? 'translate-y-0 lg:group-hover:-translate-y-3' : 'translate-y-10'
      }`}
    />
  );
}

function ArrowButton({ label, Icon, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`grid place-items-center w-11 h-11 rounded-full bg-[#f5f0e8] text-[#161311] transition cursor-pointer hover:bg-[#d6bc96] disabled:opacity-30 disabled:pointer-events-none`}
      {...props}
    >
      <Icon className="w-5 h-5" />
    </button>
  );
}

export default function WorkSection() {
  const { projects } = portfolioData;
  const trackRef = useRef(null);
  const targetRef = useRef(null); // card a click is scrolling to, so passing the others doesn't activate them
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const scrollToCard = (index) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const track = trackRef.current;
    const card = track.children[clamped];
    targetRef.current = clamped;
    setActiveIndex(clamped);
    // Only the track moves; scrollIntoView could also shift the page.
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || targetRef.current !== null) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = idx;
      }
    });
    setActiveIndex(closest);
  };

  const handleScrollEnd = () => {
    targetRef.current = null;
  };

  const handleMouseDown = (e) => {
    if (e.target.closest('a, button')) return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    const drag = dragStateRef.current;
    const track = trackRef.current;
    if (!drag.isDown || !track) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = (x - drag.startX) * 1.25;
    track.scrollLeft = drag.scrollLeft - walk;
  };

  const stopDragging = () => {
    dragStateRef.current.isDown = false;
    setIsDragging(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToCard(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToCard(activeIndex - 1);
    }
  };

  return (
    <section id="work" data-tone="dark" className="relative bg-[#12100e] text-[#f5f0e8] py-24 lg:pt-20 lg:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-8 lg:mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">SHIPPED PRODUCTS</h2>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`Jump to ${p.title}`}
                aria-current={idx === activeIndex}
                className={`h-11 px-4 rounded-full font-display text-xl font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#f5f0e8] text-[#161311]'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <ArrowButton
              label="Previous project"
              Icon={ArrowLeft}
              disabled={activeIndex === 0}
              onClick={() => scrollToCard(activeIndex - 1)}
            />
            <ArrowButton
              label="Next project"
              Icon={ArrowRight}
              disabled={activeIndex === projects.length - 1}
              onClick={() => scrollToCard(activeIndex + 1)}
            />
          </div>
        </div>
      </div>

      {/* Horizontal Scrollable & Draggable Project Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label="Selected projects horizontal gallery"
        onScroll={handleTrackScroll}
        onScrollEnd={handleScrollEnd}
        onPointerDown={handleScrollEnd}
        onWheel={handleScrollEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onKeyDown={handleKeyDown}
        className={`relative flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar px-5 sm:px-[max(2rem,calc((100vw-80rem)/2+2rem))] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d6bc96] select-none ${
          isDragging ? 'cursor-grabbing' : 'snap-x snap-mandatory cursor-grab'
        }`}
      >
        {projects.map((project, idx) => {
          const theme = THEMES[project.theme];
          const isActive = idx === activeIndex;

          return (
            <article
              key={project.id}
              onClick={() => {
                if (!isActive) scrollToCard(idx);
              }}
              className={`group relative snap-center shrink-0 w-[88vw] lg:w-[min(1120px,84vw)] lg:h-[clamp(530px,100svh-175px,600px)] rounded-3xl overflow-hidden flex flex-col lg:grid lg:grid-cols-[5fr_6fr] transition duration-500 ease-out motion-reduce:transition-none ${theme.card} ${
                isActive ? '' : 'scale-95 opacity-60 hover:opacity-90 cursor-pointer'
              }`}
            >
              <div className="p-6 sm:p-10 lg:p-8 xl:p-10 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-6xl sm:text-7xl lg:text-6xl xl:text-8xl font-extrabold tracking-tight leading-[0.85] mb-4 text-balance">
                    {project.title}
                  </h3>
                  <p className="text-xl font-semibold leading-snug mb-2 max-w-md">{project.subtitle}</p>
                  <p className="text-base leading-relaxed max-w-md">{project.description}</p>
                </div>

                <div
                  className={`transition duration-500 ease-out motion-reduce:transition-none ${
                    isActive ? 'delay-200' : 'translate-y-6 opacity-0'
                  }`}
                >
                  <p className="font-display text-4xl sm:text-5xl font-bold leading-none">
                    {project.stat.value}
                  </p>
                  <p className="text-sm mt-1 mb-5">{project.stat.label}</p>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`inline-flex items-center gap-2 h-11 px-5 rounded-full text-sm font-semibold transition-opacity hover:opacity-85 ${theme.button}`}
                    >
                      {project.linkLabel || 'View project'}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    {[
                      ['Case study', project.caseStudy],
                      ['GitHub', project.github],
                    ].map(
                      ([label, href]) =>
                        href && (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${project.title} ${label}`}
                            className="py-3 text-sm font-semibold underline underline-offset-4 hover:no-underline"
                          >
                            {label}
                          </a>
                        )
                    )}
                  </div>
                  <p className="text-sm mt-4 opacity-80">{project.tags.join(', ')}</p>
                </div>
              </div>

              <div className="relative min-w-0 flex-1 min-h-60 sm:min-h-96 lg:min-h-0 lg:h-full">
                <ProjectVisual project={project} isActive={isActive} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
