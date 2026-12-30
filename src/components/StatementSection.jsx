import Stickers from './Stickers';
import { portfolioData } from '../data/portfolioData';

export default function StatementSection() {
  const { profile, stats } = portfolioData;
  const turn = profile.statement.indexOf(',') + 1;

  return (
    <section id="about" data-tone="dark" className="relative overflow-hidden bg-[#12100e] text-[#f5f0e8] py-24 lg:pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-12 items-start mb-14 lg:mb-8">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#d6bc96] mb-8">ABOUT</h2>
            <p className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold leading-none text-balance mb-6">
              {profile.statement.slice(0, turn)}
              <span className="text-white/60">{profile.statement.slice(turn)}</span>
            </p>
            <p className="text-lg text-white/80 max-w-xl leading-relaxed">
              {profile.statementSub}
            </p>
          </div>

          <Stickers />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <div className="font-display text-4xl sm:text-5xl font-bold leading-none text-white">
                {stat.value}
              </div>
              <p className="text-base text-white/70 leading-snug max-w-56">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
