import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Send, X } from 'lucide-react';
import { DEYU_PROFILE } from '../data/deyuProfile';
import { downloadResumePdf } from '../utils/resumePdf';

interface ConnectModalProps {
  open: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const { mailtoHref, gmailHref } = useMemo(() => {
    const cleanSubject =
      subject.trim() ||
      (senderName.trim()
        ? `Photonics & Optical Interconnect Inquiry — ${senderName.trim()}`
        : 'Photonics & Optical Interconnect Inquiry for Dr. Deyu Zhou');

    const bodyLines: string[] = [];
    if (message.trim()) {
      bodyLines.push(message.trim());
    } else {
      bodyLines.push('Dear Dr. Zhou,');
    }
    if (senderName.trim()) {
      bodyLines.push('', 'Best regards,', senderName.trim());
    }

    const cleanBody = bodyLines.join('\r\n');
    const mailto = `mailto:${DEYU_PROFILE.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(cleanBody)}`;

    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      DEYU_PROFILE.email
    )}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;

    return { mailtoHref: mailto, gmailHref: gmail };
  }, [senderName, subject, message]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEYU_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = mailtoHref;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setLaunched(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-blue-600">
              Direct Contact · {DEYU_PROFILE.location}
            </p>
            <h3
              id="connect-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-slate-950 mt-1"
            >
              Connect with {DEYU_PROFILE.brandName}.
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="connect-name"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="connect-name"
                type="text"
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  setLaunched(false);
                }}
                placeholder="Jordan Taylor"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="connect-subject"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Topic
              </label>
              <input
                id="connect-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setLaunched(false);
                }}
                placeholder="1.6T / CPO Advisory · Executive Role"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="connect-message"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Message
            </label>
            <textarea
              id="connect-message"
              rows={4}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setLaunched(false);
              }}
              placeholder="Share details regarding optical interconnect strategy, NPI advisory, technical due diligence, or executive leadership..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                Send via Mail App
              </button>

              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setLaunched(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
              >
                Open in Gmail
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <a
              href={mailtoHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setLaunched(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              Direct mailto
            </a>
          </div>

          {launched && (
            <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
              Compose window triggered for{' '}
              <a
                href={mailtoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2"
              >
                {DEYU_PROFILE.email}
              </a>
              . If no desktop mail app is configured, use{' '}
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-2"
              >
                Open in Gmail
              </a>{' '}
              or copy the email address below.
            </p>
          )}
        </form>

        <div className="divide-y divide-slate-200 mt-6 border-t border-b border-slate-200">
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Email</p>
              <a
                href={mailtoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-slate-950 hover:text-blue-600 transition-colors truncate block mt-0.5"
              >
                {DEYU_PROFILE.email}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">Location &amp; Credentials</p>
              <p className="text-sm font-semibold text-slate-950 truncate mt-0.5">
                {DEYU_PROFILE.location} · Princeton Ph.D.
              </p>
            </div>
            <a
              href={DEYU_PROFILE.phoneHref}
              className="font-mono text-sm font-bold text-slate-950 hover:text-blue-600 tabular-nums transition-colors whitespace-nowrap shrink-0"
            >
              {DEYU_PROFILE.phone}
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 mt-5 text-xs text-slate-500">
          <span>{DEYU_PROFILE.citizenship}</span>
          <button
            type="button"
            onClick={() => {
              void downloadResumePdf(
                DEYU_PROFILE.resumePath,
                DEYU_PROFILE.resumeDownloadName
              );
            }}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Download CV (PDF)
          </button>
        </div>
      </div>
    </div>
  );
};
