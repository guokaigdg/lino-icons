export type IconNode = readonly [
  tag: 'circle' | 'ellipse' | 'rect' | 'path',
  attributes: Readonly<Record<string, string>>,
];
export type IconData = readonly IconNode[];
export interface IconOptions {
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  /** Keep strokes in CSS pixels when size is a positive number. */
  absoluteStrokeWidth?: boolean;
  title?: string;
}
export const SVG_NS = 'http://www.w3.org/2000/svg';
export function stroke({ size = 24, strokeWidth = 2, absoluteStrokeWidth }: IconOptions) {
  const scale = Number(size);
  return absoluteStrokeWidth &&
    Number.isFinite(scale) &&
    scale > 0 &&
    Number.isFinite(Number(strokeWidth))
    ? (24 / scale) * Number(strokeWidth)
    : strokeWidth;
}

export function attributes(options: IconOptions, labelled = false) {
  const { size = 24, color, title } = options;
  const informative = title || labelled;
  return {
    xmlns: SVG_NS,
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    color,
    'stroke-width': stroke(options),
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    focusable: 'false',
    role: informative ? 'img' : undefined,
    'aria-hidden': informative ? undefined : 'true',
    'aria-label': !labelled && title ? title : undefined,
  } as const;
}

function escape(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function attrs(obj: Record<string, string | number | undefined>) {
  return Object.entries(obj)
    .map(([key, value]) => (value === undefined ? '' : ` ${key}="${escape(String(value))}"`))
    .join('');
}

/** Render trusted Lino Icons data as an inline SVG string. No DOM or framework required. */
export function renderSvg(icon: IconData, options: IconOptions = {}) {
  const title = options.title ? `<title>${escape(options.title)}</title>` : '';
  const body = icon.map(([tag, props]) => `<${tag}${attrs(props)}/>`).join('');
  return `<svg${attrs(attributes(options))}>${title}${body}</svg>`;
}
