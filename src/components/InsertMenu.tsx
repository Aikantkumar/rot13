import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { listEncodersByCategory, type RegisteredEncoder } from '../engine/registry';
import { getLocalizedCategory, getLocalizedEncoderMeta } from '../i18n/encoders';
import type { Lang } from '../i18n/ui';
import { useTranslations } from '../i18n/utils';

interface InsertMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (encoderId: string) => void;
  title?: string;
  lang?: Lang;
}

export const InsertMenu: React.FC<InsertMenuProps> = ({
  isOpen,
  onClose,
  onSelect,
  title,
  lang = 'en',
}) => {
  const t = useTranslations(lang);
  const dialogTitle = title ?? t('pipe.insertEncoder');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const groups = useMemo(() => listEncodersByCategory(), []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map((g) => ({
        category: getLocalizedCategory(lang, g.category),
        encoders: g.encoders
          .map((enc) => getLocalizedEncoderMeta(lang, enc))
          .filter(
            (enc) =>
              enc.name.toLowerCase().includes(q) ||
              enc.description.toLowerCase().includes(q) ||
              enc.category.toLowerCase().includes(q),
          ),
      }))
      .filter((g) => g.encoders.length > 0);
  }, [groups, query, lang]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-20 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={dialogTitle}
      onClick={onClose}
    >
      <div
        className="node-card w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-[var(--border-card)] px-3 py-2.5">
          <Search className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('pipe.searchPlaceholder')}
            aria-label={t('pipe.searchPlaceholder')}
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
              {t('pipe.noMatches')}
            </p>
          ) : (
            filtered.map((group) => (
              <div key={group.category} className="mb-3 last:mb-0">
                <div className="px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
                  {group.category}
                </div>
                <div className="space-y-1">
                  {group.encoders.map((enc: RegisteredEncoder) => (
                    <button
                      key={enc.id}
                      type="button"
                      onClick={() => {
                        onSelect(enc.id);
                        onClose();
                      }}
                      className="flex w-full items-start justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-card-muted)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {enc.name}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {enc.description}
                        </div>
                      </div>
                      <span className="shrink-0 rounded bg-[var(--bg-card-muted)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                        {enc.invertible ? t('pipe.twoWay') : t('pipe.oneWay')}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
