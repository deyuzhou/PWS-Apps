import React, { useState } from 'react';
import { ArrowDownRight, Download, Menu, Sliders, X } from 'lucide-react';
import {
  DEYU_MEDIA,
  DEYU_PROFILE,
  HERO_METRICS,
  MARQUEE_ITEMS,
} from './data/deyuProfile';
import { PhotonicsBento } from './components/PhotonicsBento';
import { OpticalInterconnectLab } from './components/OpticalInterconnectLab';
import { ExperienceSection } from './components/ExperienceSection';
import { ResearchAndResume } from './components/ResearchAndResume';
import { ConnectModal } from './components/ConnectModal';
import { downloadResumePdf } from './utils/resumePdf';

const NAV_LINKS = [
  { href: '#domains', label: 'Domains' },
  { href: '#lab', label: 'Optical Lab' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#research', label: 'Research' },
];

export function App() {
  const [connectOpen, setConnectOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-white text-slate-950 flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-black hover:text-slate-700 transition-colors whitespace-nowrap shrink-0"
          >
            {DEYU_PROFILE.brandName}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-slate-950 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConnectOpen(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Connect
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-slate-200 bg-white px-6 py-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-800 hover:text-blue-600 py-1.5"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Split-Screen Editorial Hero */}
        <section className="pt-12 pb-14 lg:pt-16 lg:pb-18">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Typographic Column */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                    {DEYU_PROFILE.heroKicker}
                  </p>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-slate-950 leading-[1.05] mt-4">
                    {DEYU_PROFILE.heroHeadline}
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed mt-6 max-w-xl">
                    {DEYU_PROFILE.heroLead}
                  </p>
                </div>

                {/* Single Dominant Primary CTA + Clean Secondary Text Actions */}
                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-5">
                  <a
                    href="#domains"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-950 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Technical Domains
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#lab"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Sliders className="w-4 h-4" aria-hidden="true" />
                    Optical Lab
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      void downloadResumePdf(
                        DEYU_PROFILE.resumePath,
                        DEYU_PROFILE.resumeDownloadName
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download Resume (PDF)
                  </button>
                </div>
              </div>

              {/* Right High-Resolution Photonics Visual Container */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden bg-[#07090E] border border-slate-200 shadow-sm">
                  {!heroImgError ? (
                    <img
                      src={DEYU_MEDIA.heroFiber}
                      alt="High-precision optical fiber bundle coupling coherent blue and amber lightwave beams through a laboratory prism"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center text-slate-300 bg-slate-950">
                      <p className="font-mono text-xs uppercase tracking-wider text-blue-400">
                        Fiber Optics &amp; Photonics
                      </p>
                      <p className="font-display text-2xl font-bold mt-2">
                        {DEYU_PROFILE.fullName}
                      </p>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
                        Optical Interconnects &amp; Lightwave Systems
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        1.6T / 3.2T IM-DD · CPO / LPO / NPO · Coherent PIC · OCS
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      O-Band &amp; C-Band
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width Key Executive Metrics Row Below Hero Split */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-mono text-3xl font-bold text-slate-950 tabular-nums tracking-tight">
                    {metric.value}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 mt-1.5">
                    {metric.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="border-t border-b border-slate-200 bg-slate-50 py-3.5 overflow-hidden select-none"
        >
          <div className="animate-optical-marquee">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex items-center gap-8 pr-8 text-xs font-mono uppercase tracking-wider text-slate-500 whitespace-nowrap"
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                    <span>{item}</span>
                    <span className="text-slate-300">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Core Technical Domains Bento */}
        <PhotonicsBento />

        {/* Interactive AI Interconnect Link-Budget & Energy Lab */}
        <OpticalInterconnectLab />

        {/* 25+ Year Executive Leadership Timeline */}
        <ExperienceSection />

        {/* Education, Research Pedigree, Advisory & Full PDF CV Viewer */}
        <ResearchAndResume onOpenConnect={() => setConnectOpen(true)} />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-slate-950">
              {DEYU_PROFILE.fullName} — Fiber Optics, Interconnectivity &amp; Photonics
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {DEYU_PROFILE.location} · {DEYU_PROFILE.email} · {DEYU_PROFILE.phone}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-700">
            <a href="#domains" className="hover:text-blue-600 transition-colors">
              Domains
            </a>
            <a href="#lab" className="hover:text-blue-600 transition-colors">
              Optical Lab
            </a>
            <a href="#leadership" className="hover:text-blue-600 transition-colors">
              Leadership
            </a>
            <a href="#research" className="hover:text-blue-600 transition-colors">
              Research
            </a>
            <button
              type="button"
              onClick={() => {
                void downloadResumePdf(
                  DEYU_PROFILE.resumePath,
                  DEYU_PROFILE.resumeDownloadName
                );
              }}
              className="inline-flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Download Resume
            </button>
            <button
              type="button"
              onClick={() => setConnectOpen(true)}
              className="text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              Connect
            </button>
          </div>
        </div>
      </footer>

      {/* Direct Email / Contact Modal */}
      <ConnectModal open={connectOpen} onClose={() => setConnectOpen(false)} />
    </div>
  );
}

export default App;
