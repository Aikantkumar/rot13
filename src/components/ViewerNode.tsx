import React from 'react';
import { Clipboard, Copy, Trash2 } from 'lucide-react';
import type { BrickRunState } from '../engine/Pipe';
import type { ViewerFormat } from '../engine/Viewer';
import type { Lang } from '../i18n/ui';
import { useTranslations } from '../i18n/utils';

interface ViewerNodeProps {
  role: 'input' | 'output';
  nodeId: string;
  value: string;
  format: ViewerFormat;
  state: BrickRunState;
  readOnly?: boolean;
  byteCount: number;
  charCount: number;
  onChangeValue: (val: string) => void;
  onChangeFormat: (fmt: ViewerFormat) => void;
  onCopy: (text: string) => void;
  onPaste?: (text: string) => void;
  onClear?: () => void;
  onHoverChange: (nodeId: string | null) => void;
  registerNodeRef: (nodeId: string, el: HTMLDivElement | null) => void;
  lang?: Lang;
}

export const ViewerNode: React.FC<ViewerNodeProps> = ({
  role,
  nodeId,
  value,
  format,
  state,
  readOnly = false,
  byteCount,
  charCount,
  onChangeValue,
  onChangeFormat,
  onCopy,
  onPaste,
  onClear,
  onHoverChange,
  registerNodeRef,
  lang = 'en',
}) => {
  const t = useTranslations(lang);
  const FORMAT_OPTIONS: Array<{ label: string; value: ViewerFormat }> = [
    { label: t('viewer.format.text'), value: 'text' },
    { label: t('viewer.format.hex'), value: 'hex' },
    { label: t('viewer.format.base64'), value: 'base64' },
    { label: t('viewer.format.binary'), value: 'binary' },
    { label: t('viewer.format.decimal'), value: 'decimal' },
  ];
  const isInput = role === 'input';
  const title = isInput ? t('viewer.input') : t('viewer.output');
  const formatLabel = FORMAT_OPTIONS.find((f) => f.value === format)?.label ?? format;
  const textareaId = `${nodeId}-textarea`;
  const formatId = `${nodeId}-format`;

  const statusColor =
    state.status === 'error'
      ? 'bg-red-500'
      : state.status === 'waiting'
        ? 'bg-amber-400'
        : 'bg-emerald-500';

  const handlePasteClick = async () => {
    if (!onPaste || readOnly) return;
    try {
      const text = await navigator.clipboard.readText();
      onPaste(text);
    } catch {
      // Clipboard read permission denied; user can paste via Ctrl+V
    }
  };

  return (
    <div
      ref={(el) => registerNodeRef(nodeId, el)}
      data-node-id={nodeId}
      onMouseEnter={() => onHoverChange(nodeId)}
      onMouseLeave={() => onHoverChange(null)}
      className="node-card node-card-enter relative z-10 flex w-full shrink-0 flex-col md:w-[320px]"
    >
      {/* Connection ports */}
      {!isInput && (
        <span
          data-port="in"
          aria-hidden="true"
          className="pointer-events-none absolute -top-[5px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 border-[var(--connector-stroke)] bg-[var(--bg-card)] min-[900px]:top-1/2 min-[900px]:-left-[5px] min-[900px]:-translate-x-0 min-[900px]:-translate-y-1/2"
        />
      )}
      {isInput && (
        <span
          data-port="out"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[5px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 border-[var(--connector-stroke)] bg-[var(--bg-card)] min-[900px]:top-1/2 min-[900px]:-right-[5px] min-[900px]:bottom-auto min-[900px]:left-auto min-[900px]:-translate-x-0 min-[900px]:-translate-y-1/2"
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-black bg-[var(--bg-card)] px-3 py-2 dark:border-neutral-700">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${statusColor}`}
            title={`Status: ${state.status}`}
            aria-label={`Status: ${state.status}`}
          />
          <span className="text-sm font-black tracking-wide text-[var(--text-primary)] uppercase">
            {title}
          </span>
          {readOnly && (
            <span className="border border-black bg-[#fcc20f] px-1.5 py-0.5 text-[10px] font-bold text-black uppercase">
              {t('viewer.readOnly')}
            </span>
          )}
        </div>

        <select
          id={formatId}
          value={format}
          aria-label={`${title} format`}
          onChange={(e) => onChangeFormat(e.target.value as ViewerFormat)}
          className="rounded-none border border-black bg-[var(--bg-card-muted)] px-2 py-1 text-xs font-bold text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-black dark:border-neutral-600"
        >
          {FORMAT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Body */}
      <div className={`flex flex-col gap-2 p-3.5 text-black ${isInput ? 'bg-[#a5b8c0]' : 'bg-[#9ab6c8]'}`}>
        <label htmlFor={textareaId} className="sr-only">
          {title} content
        </label>
        <textarea
          id={textareaId}
          value={value}
          readOnly={readOnly}
          onChange={(e) => onChangeValue(e.target.value)}
          placeholder={
            isInput
              ? t('viewer.inputPlaceholder').replace('{format}', formatLabel)
              : readOnly
                ? t('viewer.outputReadOnlyPlaceholder')
                : t('viewer.outputPlaceholder').replace('{format}', formatLabel)
          }
          rows={6}
          spellCheck={false}
          className={`w-full resize-y rounded-none border border-black bg-white p-2.5 text-sm leading-relaxed text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black ${
            format !== 'text' ? 'font-mono text-xs' : ''
          } ${readOnly ? 'cursor-default opacity-90' : ''}`}
        />

        {state.status === 'error' && state.error && (
          <div
            role="alert"
            className="rounded-none border border-black bg-white px-2.5 py-1.5 text-xs font-medium text-red-700"
          >
            {state.error}
          </div>
        )}

        {state.status === 'waiting' && (
          <div className="rounded-none border border-black bg-[#fcc20f] px-2.5 py-1.5 text-xs font-bold text-black">
            {t('viewer.waiting')}
          </div>
        )}

        {/* Footer controls */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="font-mono text-[11px] font-bold text-black/80">
            {charCount} {t('viewer.ch')} · {byteCount} {t('viewer.B')}
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onCopy(value)}
              aria-label={`${t('viewer.copy')} ${title.toLowerCase()}`}
              className="inline-flex items-center gap-1 rounded-none border border-black bg-white px-2 py-1 text-[11px] font-bold text-black hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              {t('viewer.copy')}
            </button>

            {!readOnly && onPaste && (
              <button
                type="button"
                onClick={handlePasteClick}
                aria-label={`${t('viewer.paste')} ${title.toLowerCase()}`}
                className="inline-flex items-center gap-1 rounded-none border border-black bg-white px-2 py-1 text-[11px] font-bold text-black hover:bg-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <Clipboard className="h-3 w-3" aria-hidden="true" />
                {t('viewer.paste')}
              </button>
            )}

            {!readOnly && onClear && (
              <button
                type="button"
                onClick={onClear}
                aria-label={`Clear ${title.toLowerCase()}`}
                className="inline-flex items-center gap-1 rounded-none border border-black bg-white px-2 py-1 text-[11px] font-bold text-black hover:bg-red-100 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
