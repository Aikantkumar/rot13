import React from 'react';
import type { BrickSettings, SettingFieldSchema } from '../engine/Brick';

interface SettingsFormProps {
  brickId: string;
  encoderType: string;
  schema: SettingFieldSchema[];
  settings: BrickSettings;
  onChange: (patch: Partial<BrickSettings>) => void;
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
  brickId,
  encoderType,
  schema,
  settings,
  onChange,
}) => {
  const isEnigmaM4 = encoderType === 'enigma-machine' && settings.model === 'M4';

  const visibleFields = schema.filter((field) => {
    if (
      encoderType === 'enigma-machine' &&
      !isEnigmaM4 &&
      (field.key === 'rotor4' || field.key === 'pos4' || field.key === 'ring4')
    ) {
      return false;
    }
    return true;
  });

  if (visibleFields.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2.5">
      {visibleFields.map((field) => {
        const inputId = `${brickId}-${field.key}`;
        const value = settings[field.key] ?? field.defaultValue;

        if (field.type === 'segmented' && field.options) {
          return (
            <div key={field.key} className="space-y-1">
              <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                {field.label}
              </span>
              <div
                className="inline-flex w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-muted)] p-0.5"
                role="group"
                aria-label={field.label}
              >
                {field.options.map((opt) => {
                  const active = String(value) === String(opt.value);
                  return (
                    <button
                      key={String(opt.value)}
                      type="button"
                      onClick={() => {
                        const patch: Partial<BrickSettings> = { [field.key]: opt.value };
                        // When switching Enigma model to M4, default to thin reflector B_thin
                        if (encoderType === 'enigma-machine' && field.key === 'model') {
                          if (opt.value === 'M4' && !String(settings.reflector).endsWith('_thin')) {
                            patch.reflector = 'B_thin';
                          } else if (
                            opt.value !== 'M4' &&
                            String(settings.reflector).endsWith('_thin')
                          ) {
                            patch.reflector = 'B';
                          }
                        }
                        onChange(patch);
                      }}
                      className={`flex-1 rounded-md px-2 py-1 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        active
                          ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }

        if (field.type === 'select' && field.options) {
          return (
            <div key={field.key} className="space-y-1">
              <label
                htmlFor={inputId}
                className="block text-[11px] font-medium text-[var(--text-muted)]"
              >
                {field.label}
              </label>
              <select
                id={inputId}
                value={String(value)}
                onChange={(e) => {
                  const raw = e.target.value;
                  const numOpt = field.options?.find((o) => String(o.value) === raw);
                  onChange({
                    [field.key]: typeof numOpt?.value === 'number' ? Number(raw) : raw,
                  });
                }}
                className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
              >
                {field.options.map((opt) => (
                  <option key={String(opt.value)} value={String(opt.value)}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        if (field.type === 'number') {
          return (
            <div key={field.key} className="space-y-1">
              <label
                htmlFor={inputId}
                className="block text-[11px] font-medium text-[var(--text-muted)]"
              >
                {field.label}
              </label>
              <input
                id={inputId}
                type="number"
                min={field.min}
                max={field.max}
                step={field.step ?? 1}
                value={Number(value)}
                onChange={(e) => onChange({ [field.key]: Number(e.target.value) })}
                className="w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)] focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
            </div>
          );
        }

        if (field.type === 'boolean') {
          return (
            <label
              key={field.key}
              htmlFor={inputId}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-muted)]/50 px-2.5 py-1.5"
            >
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                {field.label}
              </span>
              <input
                id={inputId}
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => onChange({ [field.key]: e.target.checked })}
                className="h-4 w-4 rounded border-[var(--border-card)] accent-blue-600"
              />
            </label>
          );
        }

        return (
          <div key={field.key} className="space-y-1">
            <label
              htmlFor={inputId}
              className="block text-[11px] font-medium text-[var(--text-muted)]"
            >
              {field.label}
            </label>
            <input
              id={inputId}
              type="text"
              value={String(value)}
              placeholder={field.placeholder}
              onChange={(e) => onChange({ [field.key]: e.target.value })}
              className={`w-full rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 ${
                field.monospace ? 'font-mono' : ''
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};
