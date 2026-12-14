export type BrickDirection = 'encode' | 'decode';

export type SettingFieldType = 'select' | 'number' | 'text' | 'boolean' | 'segmented';

export interface SettingOption {
  label: string;
  value: string | number;
}

export interface SettingFieldSchema {
  key: string;
  label: string;
  type: SettingFieldType;
  defaultValue: string | number | boolean;
  options?: SettingOption[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  monospace?: boolean;
  helpText?: string;
}

export type BrickSettings = Record<string, string | number | boolean>;

/**
 * Base class for all pipeline bricks (Encoders and Viewers).
 */
export abstract class Brick<TSettings extends BrickSettings = BrickSettings> {
  public readonly id: string;
  public readonly type: string;
  public settings: TSettings;
  public direction: BrickDirection;

  constructor(
    id: string,
    type: string,
    settings: TSettings,
    direction: BrickDirection = 'encode',
  ) {
    this.id = id;
    this.type = type;
    this.settings = { ...settings };
    this.direction = direction;
  }

  /** Return default settings derived from a schema list. */
  static defaultsFromSchema(schema: SettingFieldSchema[]): BrickSettings {
    const defaults: BrickSettings = {};
    for (const field of schema) {
      defaults[field.key] = field.defaultValue;
    }
    return defaults;
  }

  /** Update one or more settings on this brick. */
  updateSettings(patch: Partial<TSettings>): void {
    this.settings = { ...this.settings, ...patch };
  }
}
