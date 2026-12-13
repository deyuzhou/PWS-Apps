import React, { useState } from 'react';
import { Download, Mail } from 'lucide-react';
import {
  ADVISORY_PILLARS,
  CORE_COMPETENCIES,
  DEYU_PROFILE,
  EDUCATION_CREDENTIALS,
} from '../data/deyuProfile';
import { downloadResumePdf } from '../utils/resumePdf';

interface ResearchAndResumeProps {
  onOpenConnect: () => void;
}

export const ResearchAndResume: React.FC<ResearchAndResumeProps> = ({
  onOpenConnect,
}) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    await downloadResumePdf(
      DEYU_PROFILE.resumePath,
      DEYU_PROFILE.resumeDownloadName
    );
    setDownloading(false);
  };

  return (
    <section
      id="research"
      className="py-20 lg:py-24 border-t border-slate-200 bg-slate-50 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Education & Research Pedigree */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
              Education &amp; Research Pedigree
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2">
              Princeton Photonics Rigor Meets Executive Strategy.
            </h2>

            <div className="mt-8 space-y-5">
              {EDUCATION_CREDENTIALS.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-2xl bg-white border border-slate-200 p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {edu.period} · {edu.location}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-blue-600 mt-1.5">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Publications & Standards Summary */}
            <div className="mt-6 rounded-2xl bg-slate-950 text-white p-6 border border-slate-800">
              <p className="text-xs font-mono uppercase tracking-wider text-blue-400">
                Publications &amp; Standards Ecosystem
              </p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <p className="font-mono text-2xl font-bold tabular-nums">
                    35 Papers
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">
                    Published in internationally renowned journals and esteemed
                    conferences in semiconductor lasers, amplifiers, optical
                    networks, components and subsystems, laser diagnostics,
                    spectroscopies, combustion, fluid mechanics, and applied physics.
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold">
                    IEEE · OIF · OCP · PCIe
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">
                    Active standards tracking and customer alignment with Nvidia,
                    Google, Meta, Microsoft, Apple, router/switch OEMs, and global
                    telecom carriers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Photonics, AI Advisory & Core Competencies */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
                Photonics, AI Advisory Practice
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mt-2">
                Strategic Consulting for Optical &amp; AI Leaders.
              </h2>

              <div className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200">
                {ADVISORY_PILLARS.map((pillar, idx) => (
                  <div key={pillar.title} className="py-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-blue-600 mt-1">
                      {pillar.scope}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies Matrix */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Selected Executive &amp; Technical Capabilities
              </p>
              <div className="mt-4 space-y-4">
                {CORE_COMPETENCIES.map((comp) => (
                  <div key={comp.group}>
                    <p className="text-xs font-semibold text-slate-950">
                      {comp.group}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {comp.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={downloading}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  {downloading ? 'Preparing PDF…' : 'Download Resume (PDF)'}
                </button>
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  Inquire Directly
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
