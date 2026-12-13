import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import {
  DomainCategory,
  TECHNICAL_DOMAINS,
  TechnicalDomain,
} from '../data/deyuProfile';

const FILTER_CATEGORIES: DomainCategory[] = [
  'All',
  'AI Interconnects',
  'Coherent & PIC',
  'Operations & NPI',
];

export const PhotonicsBento: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<DomainCategory>('All');
  const [selectedDomain, setSelectedDomain] = useState<TechnicalDomain | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedDomain) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedDomain(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDomain]);

  const filteredDomains =
    activeCategory === 'All'
      ? TECHNICAL_DOMAINS
      : TECHNICAL_DOMAINS.filter((item) => item.category === activeCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="domains"
      className="py-20 lg:py-24 border-t border-slate-200 bg-white scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
              Core Technical Domains
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2">
              From Photonic Wafer Physics to Hyperscale Optical Fabrics.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
              Select any technical domain below to inspect standards alignment,
              manufacturing economics, and multi-generational optical roadmaps.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical domains"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-slate-950 text-white border-slate-950'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-950'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filteredDomains.map((domain, index) => {
            const isFeatured =
              activeCategory === 'All' && (domain.featured || index === 0);
            const hasImage = Boolean(domain.image) && !failedImages[domain.id];

            return (
              <article
                key={domain.id}
                onClick={() => setSelectedDomain(domain)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDomain(domain);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect technical brief: ${domain.title}`}
                className={`group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-blue-500/60 hover:shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isFeatured
                    ? 'lg:col-span-7'
                    : activeCategory === 'All' && index === 1
                      ? 'lg:col-span-5'
                      : 'lg:col-span-6'
                }`}
              >
                {/* Media Frame */}
                {domain.image ? (
                  <div
                    className={`relative w-full overflow-hidden bg-slate-950 ${
                      isFeatured ? 'aspect-[16/10]' : 'aspect-[16/10]'
                    }`}
                  >
                    {hasImage ? (
                      <img
                        src={domain.image}
                        alt={domain.imageAlt ?? domain.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(domain.id)}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-400 p-8 text-center">
                        <Layers className="w-7 h-7 text-blue-500 mb-2" />
                        <p className="text-xs font-mono uppercase tracking-wider">
                          {domain.category}
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                      <p className="text-xs font-mono text-slate-200">
                        {domain.category} · {domain.standards.slice(0, 2).join(' · ')}
                      </p>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 backdrop-blur-xs text-white border border-white/20 group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full bg-slate-950 px-6 py-7 border-b border-slate-800 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-blue-400">
                        {domain.category} · Global Operations
                      </p>
                      <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums mt-2">
                        $350M+ · $100M+ · $60M
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        Infinera Sourcing · JDSU Pluggable Ops · Opnext 0-to-$60M Scale
                      </p>
                    </div>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-slate-900 text-white border border-slate-700 group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                )}

                {/* Card Copy & Key Metric */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {domain.kicker}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 mt-1.5 group-hover:text-blue-600 transition-colors">
                      {domain.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                      {domain.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono text-xl font-bold text-blue-600 tabular-nums">
                        {domain.primaryMetric}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {domain.primaryMetricLabel}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      Technical brief
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Technical Brief Lightbox Modal */}
      {selectedDomain && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setSelectedDomain(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top visual header if image exists */}
            {selectedDomain.image && !failedImages[selectedDomain.id] && (
              <div className="relative aspect-[16/8] w-full bg-slate-950 overflow-hidden">
                <img
                  src={selectedDomain.image}
                  alt={selectedDomain.imageAlt ?? selectedDomain.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedDomain(null)}
                  aria-label="Close technical brief"
                  className="absolute top-4 right-4 p-2 rounded-lg bg-slate-950/70 text-white hover:bg-slate-950 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="text-xs font-mono text-blue-300">
                    {selectedDomain.category} · {selectedDomain.kicker}
                  </p>
                  <h3
                    id="domain-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-white mt-1"
                  >
                    {selectedDomain.title}
                  </h3>
                </div>
              </div>
            )}

            <div className="p-6 sm:p-8">
              {(!selectedDomain.image || failedImages[selectedDomain.id]) && (
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-mono text-blue-600">
                      {selectedDomain.category} · {selectedDomain.kicker}
                    </p>
                    <h3
                      id="domain-modal-title"
                      className="font-display text-2xl sm:text-3xl font-bold text-slate-950 mt-1"
                    >
                      {selectedDomain.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDomain(null)}
                    aria-label="Close technical brief"
                    className="p-2 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Key Metric + Standards Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Headline Impact
                  </p>
                  <p className="font-mono text-2xl font-bold text-blue-600 tabular-nums mt-1">
                    {selectedDomain.primaryMetric}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {selectedDomain.primaryMetricLabel}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    Standards &amp; Platforms
                  </p>
                  <p className="text-sm font-medium text-slate-900 mt-1.5 leading-relaxed">
                    {selectedDomain.standards.join(' · ')}
                  </p>
                </div>
              </div>

              {/* Technical Execution Bullets */}
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Architecture &amp; Execution Highlights
                </h4>
                <ul className="mt-3 space-y-3 text-sm text-slate-700 leading-relaxed">
                  {selectedDomain.deepDive.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-blue-600 font-semibold mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Strategic Takeaway */}
              <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                  Strategic Significance
                </p>
                <p className="text-sm text-slate-800 leading-relaxed mt-1.5">
                  {selectedDomain.ecosystemImpact}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
