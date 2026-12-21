import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  GripVertical,
  Info,
  X,
} from 'lucide-react';
import type { BrickDirection, BrickSettings } from '../engine/Brick';
import type { Encoder } from '../engine/Encoder';
import type { BrickRunState } from '../engine/Pipe';
import { getLocalizedEncoderMeta } from '../i18n/encoders';
import type { Lang } from '../i18n/ui';
import { useTranslations } from '../i18n/utils';
import { SettingsForm } from './SettingsForm';

interface EncoderNodeProps {
  encoder: Encoder;
  index: number;
  totalEncoders: number;
  state: BrickRunState;
  onUpdateSettings: (id: string, patch: Partial<BrickSettings>) => void;
  onChangeDirection: (id: string, direction: BrickDirection) => void;
  onRemove: (id: string) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
  onDragStart: (index: number) => void;
  onDragOverIndex: (index: number) => void;
  onDropOnIndex: (index: number) => void;
  isDragTarget: boolean;
  onHoverChange: (nodeId: string | null) => void;
  registerNodeRef: (nodeId: string, el: HTMLDivElement | null) => void;
  lang?: Lang;
}

const ENCODER_TINT_MAP: Record<string, string> = {
  rot13: 'bg-[#c0d4a7]',
  'enigma-machine': 'bg-[#d77a7a]',
  'affine-cipher': 'bg-[#e6915d]',
  'bifid-cipher': 'bg-[#b3bd95]',
  'bacon-cipher': 'bg-[#9ab6c8]',
  rc4: 'bg-[#8c9ae0]',
};

export const EncoderNode: React.FC<EncoderNodeProps> = ({
  encoder,
  index,
  totalEncoders,
  state,
  onUpdateSettings,
  onChangeDirection,
  onRemove,
  onMove,
  onDragStart,
  onDragOverIndex,
  onDropOnIndex,
  isDragTarget,
  onHoverChange,
  registerNodeRef,
  lang = 'en',
}) => {
  const t = useTranslations(lang);
  const meta = getLocalizedEncoderMeta(lang, encoder.meta);
  const [collapsed, setCollapsed] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const tintClass = ENCODER_TINT_MAP[encoder.type] ?? 'bg-[#a5b8c0]';

  const statusColor =
    state.status === 'error'
      ? 'bg-red-500'
      : state.status === 'waiting'
        ? 'bg-amber-400'
        : 'bg-emerald-500';

  return (
    <div
      ref={(el) => registerNodeRef(encoder.id, el)}
      data-node-id={encoder.id}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(index));
        onDragStart(index);
      }}
      onDragOver={(e) => {
        e.preventDefault();
        onDragOverIndex(index);
      }}
      onDrop={(e) => {
        e.preventDefault();
        onDropOnIndex(index);
      }}
      onMouseEnter={() => onHoverChange(encoder.id)}
      onMouseLeave={() => onHoverChange(null)}
      className={`node-card node-card-enter relative z-10 flex w-full shrink-0 flex-col md:w-[300px] ${
        isDragTarget ? 'ring-2 ring-blue-600' : ''
      }`}
    >
      {/* Input & Output Ports */}
      <span
        data-port="in"
        aria-hidden="true"
        className="pointer-events-none absolute -top-[5px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 border-[var(--connector-stroke)] bg-[var(--bg-card)] min-[900px]:top-1/2 min-[900px]:-left-[5px] min-[900px]:-translate-x-0 min-[900px]:-translate-y-1/2"
      />
      <span
        data-port="out"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full border-2 border-[var(--connector-stroke)] bg-[var(--bg-card)] min-[900px]:top-1/2 min-[900px]:-right-[5px] min-[900px]:bottom-auto min-[900px]:left-auto min-[900px]:-translate-x-0 min-[900px]:-translate-y-1/2"
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-1.5 border-b border-black bg-[var(--bg-card)] px-3 py-2 dark:border-neutral-700">
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            className="cursor-grab text-[var(--text-muted)] active:cursor-grabbing"
            title={t('encoder.drag')}
            aria-hidden="true"
          >
            <GripVertical className="h-4 w-4" />
          </span>
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${statusColor}`}
            title={`Status: ${state.status}`}
            aria-label={`Status: ${state.status}`}
          />
          <span className="truncate text-sm font-black tracking-wide text-[var(--text-primary)] uppercase">
            {meta.name}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={() => onMove(index, index - 1)}
            disabled={index === 0}
            aria-label={`${t('encoder.moveLeft')} ${meta.name}`}
            title={t('encoder.moveLeft')}
            className="rounded-none p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)] disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onMove(index, index + 1)}
            disabled={index === totalEncoders - 1}
            aria-label={`${t('encoder.moveRight')} ${meta.name}`}
            title={t('encoder.moveRight')}
            className="rounded-none p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)] disabled:opacity-30"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? `Expand ${meta.name}` : `Collapse ${meta.name}`}
            aria-expanded={!collapsed}
            className="rounded-none p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)]"
          >
            {collapsed ? (
              <ChevronDown className="h-3.5 w-3.5" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onRemove(encoder.id)}
            aria-label={`${t('encoder.remove')} ${meta.name}`}
            title={t('encoder.remove')}
            className="rounded-none p-1 text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Direction toggle bar */}
      <div className="flex items-center justify-between gap-2 border-b border-black bg-[var(--bg-card-muted)] px-3 py-1.5 dark:border-neutral-700">
        <div
          className="inline-flex rounded-none border border-black bg-[var(--bg-card)] p-0.5 dark:border-neutral-600"
          role="group"
          aria-label={`${meta.name} direction`}
        >
          {(['encode', 'decode'] as const).map((dir) => {
            const active = encoder.direction === dir;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => onChangeDirection(encoder.id, dir)}
                className={`rounded-none px-2.5 py-0.5 text-[11px] font-bold uppercase transition-colors ${
                  active
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t(dir === 'encode' ? 'encoder.encode' : 'encoder.decode')}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowInfo((s) => !s)}
          aria-label={`${t('encoder.info')} ${meta.name}`}
          aria-expanded={showInfo}
          className="inline-flex items-center gap-1 rounded-none border border-black bg-[var(--bg-card)] px-2 py-0.5 text-[11px] font-bold text-[var(--text-primary)] hover:bg-[var(--bg-card-muted)] dark:border-neutral-600"
        >
          <Info className="h-3.5 w-3.5" />
          {t('encoder.info')}
        </button>
      </div>

      {/* Body */}
      {!collapsed && (
        <div className={`space-y-3 p-3.5 text-black ${tintClass}`}>
          <p className="text-xs leading-snug text-black">{meta.description}</p>

          {showInfo && (
            <div className="rounded-none border border-black bg-white/90 p-2.5 text-xs leading-relaxed text-black">
              {meta.explainer}
            </div>
          )}

          {meta.securityNotice && (
            <div className="flex items-start gap-2 rounded-none border border-black bg-[#fcc20f] px-2.5 py-2 text-xs font-medium text-black">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{meta.securityNotice}</span>
            </div>
          )}

          <SettingsForm
            brickId={encoder.id}
            encoderType={encoder.type}
            schema={encoder.meta.settingsSchema}
            settings={encoder.settings}
            onChange={(patch) => onUpdateSettings(encoder.id, patch)}
            lang={lang}
          />

          {state.telemetry?.rotorPositions && (
            <div className="flex items-center justify-between rounded-none border border-black bg-white px-2.5 py-1.5 text-xs text-black">
              <span className="font-bold text-black/75">{t('encoder.rotorPos')}</span>
              <span className="font-mono font-bold tracking-widest text-black">
                {state.telemetry.rotorPositions}
              </span>
            </div>
          )}

          {state.telemetry?.bytes && (
            <div className="flex items-center justify-between rounded-none border border-black bg-white px-2.5 py-1.5 text-xs text-black">
              <span className="font-bold text-black/75">{t('encoder.bytes')}</span>
              <span className="font-mono text-black">{state.telemetry.bytes}</span>
            </div>
          )}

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
        </div>
      )}
    </div>
  );
};
