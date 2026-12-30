import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ContactSection() {
  const { profile, socials } = portfolioData;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" data-tone="light" className="bg-[#12100e] lg:min-h-svh lg:flex lg:flex-col">
      {/* On large screens the contact details and the wordmark share exactly one screen */}
      <div className="relative overflow-hidden rounded-b-3xl sm:rounded-b-[2.5rem] bg-gradient-to-b from-[#efe8dc] via-[#e5d9c6] to-[#d9c7ae] text-[#161311] pt-24 pb-10 lg:pb-6">
        <div className="absolute inset-0 bg-halftone-light pointer-events-none opacity-65" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 pb-4 lg:pb-6">
            {/* Left: headline and email */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.92]">
                LET&apos;S BUILD
                <br />
                SOMETHING SHARP
                <span
                  className="inline-block w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-(--accent-pop) ml-1.5"
                  aria-hidden="true"
                />
              </h2>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${profile.email}`}
                className="block text-2xl sm:text-3xl font-medium tracking-tight hover:text-(--accent-pop) transition-colors break-all"
              >
                {profile.email}
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 pl-5 pr-2.5 py-2 rounded-full bg-[#161311] text-[#f5f0e8] text-sm font-medium hover:bg-(--accent-pop) transition-colors"
                >
                  <span>Write to me</span>
                  <span className="w-6 h-6 rounded-full bg-[#d6bc96] text-[#161311] flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/65 hover:bg-white/90 text-[#161311] text-sm font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0b6844]" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
              </div>
            </div>

            {/* Right: what I'm open to, and where else to find me */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:pt-2">
              <p className="text-lg leading-normal">{profile.availability}</p>
              <div className="divide-y divide-[#100e1b]/15 border-t border-b border-[#100e1b]/15">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer noopener' : undefined}
                  className="group py-3 lg:py-2.5 flex items-center justify-between text-lg font-medium hover:px-2 transition-all"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:text-(--accent-pop) transition-colors" />
                </a>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The end of the page: the small print either side of the giant name, which stands on the edge */}
      <div className="lg:flex-1 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-8 lg:pt-0 grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-end gap-y-8 text-sm leading-relaxed text-[#efe8dc]/75">
        <p className="lg:pb-8">
          {profile.footerNote.split(' · ').map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        {/* The viewBox hugs the letters and cuts them off at the baseline, so they stand on the edge */}
        <svg
          aria-hidden="true"
          viewBox="2.2 -66 161.6 66"
          className="order-last col-span-2 lg:order-none lg:col-span-1 w-[calc(100vw-2.5rem)] sm:w-[calc(100vw-4rem)] lg:w-auto lg:h-[clamp(140px,100svh-480px,300px)] xl:h-[clamp(140px,100svh-455px,300px)] font-display font-bold fill-[#efe8dc]"
        >
          <text fontSize="100" letterSpacing="1.5">
            {profile.firstName}
          </text>
        </svg>
        <a
          href="#top"
          className="justify-self-end whitespace-nowrap lg:mb-8 inline-flex items-center gap-1.5 font-medium text-[#efe8dc] hover:underline underline-offset-4"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
}
