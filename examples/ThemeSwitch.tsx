import { SunIcon, MoonIcon, MonitorIcon } from 'lino-icons/react';
const items = [
  ['light', 'Light', SunIcon],
  ['dark', 'Dark', MoonIcon],
  ['system', 'System', MonitorIcon],
] as const;
type Mode = (typeof items)[number][0];
export function ThemeSwitch({ mode, onChange }: { mode: Mode; onChange: (value: Mode) => void }) {
  return (
    <div role="group" aria-label="Appearance">
      {items.map(([value, label, Icon]) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          title={label}
          aria-pressed={mode === value}
          onClick={() => onChange(value)}
        >
          <Icon size={18} />
        </button>
      ))}
    </div>
  );
}
