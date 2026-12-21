import React from 'react';
import type { BrickSettings, SettingFieldSchema } from '../engine/Brick';
import { getLocalizedFieldLabel, getLocalizedOptionLabel } from '../i18n/encoders';
import type { Lang } from '../i18n/ui';

interface SettingsFormProps {
  brickId: string;
  encoderType: string;
  schema: SettingFieldSchema[];
  settings: BrickSettings;
  onChange: (patch: Partial<BrickSettings>) => void;
  lang?: Lang;
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
  brickId,
  encoderType,
  schema,
  settings,
  onChange,
  lang = 'en',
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
        const fieldLabel = getLocalizedFieldLabel(lang, encoderType, field.key, field.label);

        if (field.type === 'segmented' && field.options) {
          return (
            <div key={field.key} className="space-y-1">
              <span className="block text-[11px] font-bold tracking-wide text-black/80 uppercase">
                {fieldLabel}
              </span>
              <div
                className="inline-flex w-full rounded-none border border-black bg-white p-0.5"
                role="group"
                aria-label={fieldLabel}
              >
                {field.options.map((opt) => {
                  const active = String(value) === String(opt.value);
                  const optLabel = getLocalizedOptionLabel(lang, encoderType, field.key, String(opt.value), opt.label);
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
                      className={`flex-1 rounded-none px-2 py-1 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                        active
                          ? 'bg-black text-white'
                          : 'text-black hover:bg-neutral-100'
                      }`}
                    >
                      {optLabel}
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
                className="block text-[11px] font-bold tracking-wide text-black/80 uppercase"
              >
                {fieldLabel}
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
                className="w-full rounded-none border border-black bg-white px-2.5 py-1.5 text-xs font-medium text-black focus:outline-none focus:ring-2 focus:ring-black"
              >
                {field.options.map((opt) => (
                  <option key={String(opt.value)} value={String(opt.value)}>
                    {getLocalizedOptionLabel(lang, encoderType, field.key, String(opt.value), opt.label)}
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
                className="block text-[11px] font-bold tracking-wide text-black/80 uppercase"
              >
                {fieldLabel}
              </label>
              <input
                id={inputId}
                type="number"
                min={field.min}
                max={field.max}
                step={field.step ?? 1}
                value={Number(value)}
                onChange={(e) => onChange({ [field.key]: Number(e.target.value) })}
                className="w-full rounded-none border border-black bg-white px-2.5 py-1.5 font-mono text-xs text-black focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          );
        }

        if (field.type === 'boolean') {
          return (
            <label
              key={field.key}
              htmlFor={inputId}
              className="flex cursor-pointer items-center justify-between gap-2 rounded-none border border-black bg-white px-2.5 py-1.5"
            >
              <span className="text-xs font-bold text-black">
                {fieldLabel}
              </span>
              <input
                id={inputId}
                type="checkbox"
                checked={Boolean(value)}
                onChange={(e) => onChange({ [field.key]: e.target.checked })}
                className="h-4 w-4 rounded-none border border-black accent-black"
              />
            </label>
          );
        }

        return (
          <div key={field.key} className="space-y-1">
            <label
              htmlFor={inputId}
              className="block text-[11px] font-bold tracking-wide text-black/80 uppercase"
            >
              {fieldLabel}
            </label>
            <input
              id={inputId}
              type="text"
              value={String(value)}
              placeholder={field.placeholder}
              onChange={(e) => onChange({ [field.key]: e.target.value })}
              className={`w-full rounded-none border border-black bg-white px-2.5 py-1.5 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black ${
                field.monospace ? 'font-mono' : ''
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};
