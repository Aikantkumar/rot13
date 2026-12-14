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
}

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
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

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
      <div className="flex items-center justify-between gap-1.5 border-b border-[var(--border-card)] px-2.5 py-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            className="cursor-grab text-[var(--text-muted)] active:cursor-grabbing"
            title="Drag to reorder"
            aria-hidden="true"
          >
            <GripVertical className="h-4 w-4" />
          </span>
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${statusColor}`}
            title={`Status: ${state.status}`}
            aria-label={`Status: ${state.status}`}
          />
          <span className="truncate text-sm font-semibold text-[var(--text-primary)]">
            {encoder.meta.name}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={() => onMove(index, index - 1)}
            disabled={index === 0}
            aria-label={`Move ${encoder.meta.name} left`}
            title="Move left"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)] disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onMove(index, index + 1)}
            disabled={index === totalEncoders - 1}
            aria-label={`Move ${encoder.meta.name} right`}
            title="Move right"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)] disabled:opacity-30"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? `Expand ${encoder.meta.name}` : `Collapse ${encoder.meta.name}`}
            aria-expanded={!collapsed}
            className="rounded p-1 text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)]"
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
            aria-label={`Remove ${encoder.meta.name}`}
            title="Remove brick"
            className="rounded p-1 text-[var(--text-muted)] hover:bg-red-500/10 hover:text-red-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Direction toggle bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border-card)] bg-[var(--bg-card-muted)]/40 px-3 py-1.5">
        <div
          className="inline-flex rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] p-0.5"
          role="group"
          aria-label={`${encoder.meta.name} direction`}
        >
          {(['encode', 'decode'] as const).map((dir) => {
            const active = encoder.direction === dir;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => onChangeDirection(encoder.id, dir)}
                className={`rounded px-2.5 py-0.5 text-[11px] font-semibold capitalize transition-colors ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {dir}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowInfo((s) => !s)}
          aria-label={`About ${encoder.meta.name}`}
          aria-expanded={showInfo}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)] hover:bg-[var(--bg-card-muted)] hover:text-[var(--text-primary)]"
        >
          <Info className="h-3.5 w-3.5" />
          Info
        </button>
      </div>

      {/* Body */}
      {!collapsed && (
        <div className="space-y-3 p-3.5">
          <p className="text-xs leading-snug text-[var(--text-secondary)]">
            {encoder.meta.description}
          </p>

          {showInfo && (
            <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-muted)]/60 p-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {encoder.meta.explainer}
            </div>
          )}

          {encoder.meta.securityNotice && (
            <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-2 text-xs text-amber-800 dark:text-amber-300">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{encoder.meta.securityNotice}</span>
            </div>
          )}

          <SettingsForm
            brickId={encoder.id}
            encoderType={encoder.type}
            schema={encoder.meta.settingsSchema}
            settings={encoder.settings}
            onChange={(patch) => onUpdateSettings(encoder.id, patch)}
          />

          {state.telemetry?.rotorPositions && (
            <div className="flex items-center justify-between rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-muted)] px-2.5 py-1.5 text-xs">
              <span className="text-[var(--text-muted)]">Live Rotor Pos:</span>
              <span className="font-mono font-bold tracking-widest text-[var(--text-primary)]">
                {state.telemetry.rotorPositions}
              </span>
            </div>
          )}

          {state.telemetry?.bytes && (
            <div className="flex items-center justify-between rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-muted)] px-2.5 py-1.5 text-xs">
              <span className="text-[var(--text-muted)]">Bytes:</span>
              <span className="font-mono text-[var(--text-primary)]">{state.telemetry.bytes}</span>
            </div>
          )}

          {state.status === 'error' && state.error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 text-xs text-red-600 dark:text-red-400"
            >
              {state.error}
            </div>
          )}

          {state.status === 'waiting' && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-700 dark:text-amber-300">
              Waiting for valid input
            </div>
          )}
        </div>
      )}
    </div>
  );
};
