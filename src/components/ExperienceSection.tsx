import React, { useState } from 'react';
import {
  EXPERIENCE_TIMELINE,
  ExperienceFilter,
} from '../data/deyuProfile';

const FILTERS: ExperienceFilter[] = [
  'All',
  'Strategy & P&L',
  'Engineering & NPI',
  'Research & Academia',
];

export const ExperienceSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('All');

  const items =
    activeFilter === 'All'
      ? EXPERIENCE_TIMELINE
      : EXPERIENCE_TIMELINE.filter((item) => item.category === activeFilter);

  return (
    <section
      id="leadership"
      className="py-20 lg:py-24 border-t border-slate-200 bg-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
              Executive Leadership &amp; Career Trajectory
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2">
              25+ Years Scaling Optical Innovation Into Global Revenue.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
              From foundational lightwave research at Princeton and Bell Labs to
              P&amp;L ownership, $350M+ sourcing leadership, and hyperscaler AI
              interconnect scale.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter executive experience"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-950'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Editorial Row-Based Timeline */}
        <div className="mt-12 divide-y divide-slate-200 border-t border-b border-slate-200">
          {items.map((item) => (
            <article
              key={item.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Left Column: Period, Organization & Quantified Impact */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-slate-500 tabular-nums">
                    {item.period} · {item.location}
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-950 mt-1.5">
                    {item.organization}
                  </h3>
                  <p className="text-sm font-semibold text-blue-600 mt-1">
                    {item.role}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="font-mono text-lg font-bold text-slate-950 tabular-nums">
                    {item.impactMetric}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.impactCaption}
                  </p>
                </div>
              </div>

              {/* Right Column: Accomplishments */}
              <div className="lg:col-span-8">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {item.category}
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-blue-600 font-semibold mt-0.5 shrink-0">
                        —
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
