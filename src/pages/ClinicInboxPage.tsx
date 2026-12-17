import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Lock,
  Unlock,
  RefreshCw,
  Copy,
  Check,
  Search,
  ExternalLink,
  Star,
  Image as ImageIcon,
  X,
  AlertCircle,
  Link2,
  Download,
  Trash2,
} from 'lucide-react';
import { DentHouseLogo } from '../components/DentHouseLogo';
import { SEOHead } from '../components/SEOHead';
import { LOCAL_REVIEWS_STORAGE_KEY, StoredClientReview } from './ShareReviewPage';

const INBOX_PIN =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_INBOX_PIN) || '2026';

const SESSION_PIN_KEY = 'denthouse_inbox_pin';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DH';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDisplayDate(rawDate: any, fallbackCreatedAt: any): string {
  const str = String(rawDate || fallbackCreatedAt || '').trim();
  if (!str) return '';
  // Google Sheets converts strings like "17 Dec 2026" into ISO timestamps like "2026-12-17T00:00:00.000Z"
  if (/^\d{4}-\d{2}-\d{2}T/.test(str)) {
    const parsed = new Date(str);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
  }
  return str;
}

function normalizeRemoteReview(raw: any, idx: number): StoredClientReview {
  const tagsRaw = Array.isArray(raw.tags)
    ? raw.tags
    : typeof raw.tagsText === 'string'
    ? raw.tagsText.split(',').map((s: string) => s.trim()).filter(Boolean)
    : [];

  return {
    id: String(raw.id || `remote-${idx}`),
    createdAt: String(raw.createdAt || raw.timestamp || ''),
    displayDate: formatDisplayDate(raw.displayDate, raw.createdAt || raw.timestamp),
    rating: Math.min(5, Math.max(1, Number(raw.rating) || 5)),
    name: String(raw.name || 'Patient'),
    country: String(raw.country || ''),
    treatment: String(raw.treatment || ''),
    tags: tagsRaw,
    review: String(raw.review || ''),
    permission: String(raw.permission || '').toUpperCase() === 'YES' ? 'YES' : 'NO',
    photoDataUrl:
      typeof raw.photoDataUrl === 'string' && raw.photoDataUrl.startsWith('data:image/')
        ? raw.photoDataUrl
        : undefined,
  };
}

export const ClinicInboxPage: React.FC = () => {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);

  const [reviews, setReviews] = useState<StoredClientReview[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncWarning, setSyncWarning] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedShareLink, setCopiedShareLink] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<
    'all' | 'bonding' | 'emax' | 'implants' | 'whitening' | 'gum' | 'permission'
  >('all');
  const [previewPhoto, setPreviewPhoto] = useState<{ src: string; name: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const savedPin = sessionStorage.getItem(SESSION_PIN_KEY);
      if (savedPin && savedPin === INBOX_PIN) {
        setUnlockedPin(savedPin);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  const loadLocalReviews = (): StoredClientReview[] => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LOCAL_REVIEWS_STORAGE_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeRemoteReview);
    } catch {
      return [];
    }
  };

  const fetchReviews = useCallback(async (activePin: string) => {
    setLoading(true);
    setSyncWarning('');
    const localList = loadLocalReviews();

    try {
      const apiRes = await fetch(`/api/reviews?pin=${encodeURIComponent(activePin)}`, {
        method: 'GET',
        cache: 'no-store',
      });
      const contentType = apiRes.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setSyncWarning(
          'Live Cloudflare inbox API is unavailable in this preview (showing reviews submitted from this browser only).'
        );
        setReviews(localList);
        return;
      }

      const data = (await apiRes.json()) as {
        ok?: boolean;
        error?: string;
        reviews?: unknown[];
      };

      if (data && data.ok === true && Array.isArray(data.reviews)) {
        const remoteList = data.reviews.map(normalizeRemoteReview);
        const mergedMap = new Map<string, StoredClientReview>();
        for (const r of remoteList) mergedMap.set(r.id, r);
        for (const l of localList) {
          if (!mergedMap.has(l.id)) mergedMap.set(l.id, l);
        }
        const merged = Array.from(mergedMap.values()).sort((a, b) =>
          (b.createdAt || '').localeCompare(a.createdAt || '')
        );
        setReviews(merged);
      } else if (data && data.error === 'Invalid PIN') {
        setSyncWarning('Passcode rejected by server. Please lock and re-enter the clinic passcode.');
        setReviews([]);
      } else {
        setSyncWarning((data && data.error) || 'Could not load reviews from Cloudflare storage.');
        setReviews(localList);
      }
    } catch {
      setSyncWarning('Network error reaching Cloudflare inbox storage (showing local submissions from this browser only).');
      setReviews(localList);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (unlockedPin) {
      fetchReviews(unlockedPin);
    }
  }, [unlockedPin, fetchReviews]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === INBOX_PIN) {
      setPinError('');
      setUnlockedPin(pinInput.trim());
      try {
        sessionStorage.setItem(SESSION_PIN_KEY, pinInput.trim());
      } catch {
        // sessionStorage unavailable
      }
    } else {
      setPinError('Incorrect passcode. Please try again.');
    }
  };

  const handleLock = () => {
    setUnlockedPin(null);
    setPinInput('');
    try {
      sessionStorage.removeItem(SESSION_PIN_KEY);
    } catch {
      // ignore
    }
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === key ? null : curr));
      }, 2000);
    } catch {
      // fallback
    }
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/share-review`
      : 'https://denthousemarrakech.com/share-review';

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShareLink(true);
      window.setTimeout(() => setCopiedShareLink(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!unlockedPin) return;
    setDeletingId(id);
    try {
      await fetch(
        `/api/reviews?id=${encodeURIComponent(id)}&pin=${encodeURIComponent(unlockedPin)}`,
        { method: 'DELETE' }
      );
    } catch {
      // Also clear from local state/cache below
    }
    try {
      const existing = JSON.parse(localStorage.getItem(LOCAL_REVIEWS_STORAGE_KEY) || '[]');
      if (Array.isArray(existing)) {
        const nextLocal = existing.filter((item: any) => item && item.id !== id);
        localStorage.setItem(LOCAL_REVIEWS_STORAGE_KEY, JSON.stringify(nextLocal));
      }
    } catch {
      // ignore
    }
    setReviews((prev) => prev.filter((r) => r.id !== id));
    setConfirmDeleteId(null);
    setDeletingId(null);
  };

  const handleExportCsv = () => {
    const csvEscape = (value: string | number) => {
      const raw = String(value ?? '').replace(/\r?\n/g, ' ');
      return `"${raw.replace(/"/g, '""')}"`;
    };
    const headers = ['Date', 'Patient Name', 'Country', 'Treatment', 'Rating', 'Highlights', 'Permission', 'Review'];
    const rows = reviews.map((r) => [
      csvEscape(r.displayDate || r.createdAt),
      csvEscape(r.name),
      csvEscape(r.country),
      csvEscape(r.treatment),
      csvEscape(r.rating),
      csvEscape(r.tags.join(', ')),
      csvEscape(r.permission),
      csvEscape(r.review),
    ]);
    const csvContent = '\uFEFF' + [headers.map(csvEscape).join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `denthouse-reviews-${today}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviews.filter((rev) => {
      const trLower = rev.treatment.toLowerCase();
      if (filterMode === 'bonding' && !trLower.includes('bonding')) return false;
      if (filterMode === 'emax' && !trLower.includes('e.max') && !trLower.includes('emax')) return false;
      if (filterMode === 'implants' && !trLower.includes('implant')) return false;
      if (filterMode === 'whitening' && !trLower.includes('whitening')) return false;
      if (filterMode === 'gum' && !trLower.includes('gum')) return false;
      if (filterMode === 'permission' && rev.permission !== 'YES') return false;
      if (!q) return true;
      return (
        rev.name.toLowerCase().includes(q) ||
        rev.country.toLowerCase().includes(q) ||
        trLower.includes(q) ||
        rev.review.toLowerCase().includes(q)
      );
    });
  }, [reviews, searchQuery, filterMode]);

  const stats = useMemo(() => {
    const total = reviews.length;
    const avg =
      total > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1)
        : '—';
    const ready = reviews.filter((r) => r.permission === 'YES').length;
    return { total, avg, ready };
  }, [reviews]);

  if (!unlockedPin) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4 py-12">
        <SEOHead routePath="/clinic-inbox" />
        <div className="w-full max-w-md bg-white text-slate-900 rounded-3xl p-7 sm:p-9 shadow-2xl border border-slate-200">
          <div className="flex justify-center mb-6">
            <DentHouseLogo size="md" />
          </div>
          <div className="text-center space-y-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#0284C7] text-[11px] font-bold uppercase tracking-wider">
              <Lock className="w-3 h-3" />
              <span>Private Clinic Access</span>
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
              Client Reviews Inbox
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Enter your clinic passcode to view and copy submitted patient experiences.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label htmlFor="clinic-pin" className="block text-xs font-bold text-slate-700 mb-1.5">
                Clinic Passcode
              </label>
              <input
                id="clinic-pin"
                type="password"
                autoFocus
                placeholder="Enter passcode"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-sm text-slate-900 text-center tracking-widest font-semibold"
              />
            </div>

            {pinError && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 text-center font-medium">
                {pinError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 px-5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              Unlock Private Inbox
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <SEOHead routePath="/clinic-inbox" />

      {/* Dark Editorial Header */}
      <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#0b2342] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <DentHouseLogo theme="dark" size="sm" />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[11px] font-bold uppercase tracking-wider">
                <Unlock className="w-3 h-3" />
                <span>Private Inbox</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {copiedShareLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copiedShareLink ? 'Client Link Copied!' : 'Copy Client Link'}</span>
              </button>

              <a
                href="/share-review"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                <span>Open Client Form</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={reviews.length === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-40"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Excel (.csv)</span>
              </button>

              <button
                type="button"
                onClick={() => fetchReviews(unlockedPin)}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleLock}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock</span>
              </button>
            </div>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Client Experiences &amp; Reviews
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Read submitted client experiences and copy any quote cleanly in one click.
          </p>

          {/* Stats Strip */}
          <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-4">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Total Received
              </span>
              <span className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 block">
                {stats.total} {stats.total === 1 ? 'Review' : 'Reviews'}
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-4">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Average Rating
              </span>
              <span className="text-lg sm:text-2xl font-extrabold text-white mt-0.5 block">
                {stats.avg} ★
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3.5 sm:p-4">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                Publish Permission
              </span>
              <span className="text-lg sm:text-2xl font-extrabold text-emerald-300 mt-0.5 block">
                {stats.ready} Ready
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Feed */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        {syncWarning && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{syncWarning}</span>
          </div>
        )}

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search name, country, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-white border border-slate-200 focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 outline-hidden text-xs sm:text-sm text-slate-900"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${reviews.length})` },
                { id: 'bonding', label: 'Composite Bonding' },
                { id: 'emax', label: 'E.max Veneers' },
                { id: 'implants', label: 'Implants' },
                { id: 'whitening', label: 'Whitening' },
                { id: 'gum', label: 'Gum Care' },
                { id: 'permission', label: 'Permission: YES' },
              ] as const
            ).map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => setFilterMode(chip.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  filterMode === chip.id
                    ? 'bg-[#0284C7] border-[#0284C7] text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State vs Cards */}
        {filteredReviews.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center space-y-3">
            <p className="font-serif text-xl font-bold text-slate-900">
              {reviews.length === 0 ? 'No reviews submitted yet' : 'No matching reviews'}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              {reviews.length === 0
                ? 'Share your private client review link with patients after treatment and every response will appear right here ready to copy.'
                : 'Try clearing your search or filter selection.'}
            </p>
            {reviews.length === 0 && (
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold cursor-pointer"
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>{copiedShareLink ? 'Copied!' : `Copy Client Link (${shareUrl})`}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReviews.map((rev) => {
              const quoteCopyKey = `${rev.id}-quote`;
              const allCopyKey = `${rev.id}-all`;
              const starsText = '★'.repeat(rev.rating) + '☆'.repeat(5 - rev.rating);
              const fullFormatted = `${starsText} (${rev.rating}/5)\n${rev.name}${
                rev.country ? ` · ${rev.country}` : ''
              }${rev.treatment ? ` · ${rev.treatment}` : ''}\n"${rev.review}"`;

              return (
                <article
                  key={rev.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-3.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-[#0284C7] text-white font-bold text-sm flex items-center justify-center shrink-0">
                        {getInitials(rev.name)}
                      </div>
                      <div>
                        <h2 className="text-sm sm:text-base font-bold text-slate-900">{rev.name}</h2>
                        <div className="text-xs text-slate-500">
                          {[rev.country, rev.displayDate].filter(Boolean).join(' · ')}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {rev.treatment
                        .split('+')
                        .map((item) => item.trim())
                        .filter(Boolean)
                        .map((item) => (
                          <span
                            key={item}
                            className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#0369A1] text-[11px] font-bold"
                          >
                            {item}
                          </span>
                        ))}
                      <span
                        className={`px-3 py-1 rounded-full border text-[11px] font-bold ${
                          rev.permission === 'YES'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-slate-100 border-slate-200 text-slate-600'
                        }`}
                      >
                        {rev.permission === 'YES' ? '✓ Permission: YES' : 'Private Only (NO)'}
                      </span>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-4 h-4 ${
                            s <= rev.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-100 text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-700">{rev.rating}/5</span>
                  </div>

                  {/* Quote */}
                  <blockquote className="bg-[#FAF8F5] border-l-3 border-[#0284C7] rounded-r-xl px-4 py-3 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    “{rev.review}”
                  </blockquote>

                  {/* Highlight Tags */}
                  {rev.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {rev.tags.map((tg) => (
                        <span
                          key={tg}
                          className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold"
                        >
                          {tg}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Copy Action Bar */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(quoteCopyKey, rev.review)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          copiedId === quoteCopyKey
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                        }`}
                      >
                        {copiedId === quoteCopyKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === quoteCopyKey ? 'Copied Text!' : 'Copy Review Text'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => copyText(allCopyKey, fullFormatted)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          copiedId === allCopyKey
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        {copiedId === allCopyKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedId === allCopyKey ? 'Copied All!' : 'Copy All (Name + Quote)'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {rev.photoDataUrl && (
                        <button
                          type="button"
                          onClick={() => setPreviewPhoto({ src: rev.photoDataUrl!, name: rev.name })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-[#0284C7]" />
                          <span>View Photo</span>
                        </button>
                      )}

                      {confirmDeleteId === rev.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={deletingId === rev.id}
                            onClick={() => handleDeleteReview(rev.id)}
                            className="px-2.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                          >
                            {deletingId === rev.id ? 'Deleting...' : 'Confirm Delete'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(rev.id)}
                          title="Delete review"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-red-300 hover:text-red-600 text-xs font-semibold text-slate-500 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Photo Preview Modal */}
      {previewPhoto && (
        <div
          onClick={() => setPreviewPhoto(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">Photo from {previewPhoto.name}</span>
              <button
                type="button"
                onClick={() => setPreviewPhoto(null)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-slate-50 flex justify-center">
              <img
                src={previewPhoto.src}
                alt={`Review attachment from ${previewPhoto.name}`}
                className="max-h-[70vh] rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
