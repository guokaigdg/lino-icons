import { createElement as h, forwardRef, type SVGProps } from 'react';
import { attributes, type IconData, type IconOptions } from './core.js';

export type IconProps = IconOptions &
  Omit<SVGProps<SVGSVGElement>, keyof IconOptions | 'ref' | 'children' | 'dangerouslySetInnerHTML'>;
export function createIcon(name: string, icon: IconData) {
  const Icon = forwardRef<SVGSVGElement, IconProps>((props, ref) => {
    const { size, color, strokeWidth, absoluteStrokeWidth, title, ...rest } = props;
    const {
      'stroke-width': width,
      'stroke-linecap': cap,
      'stroke-linejoin': join,
      ...base
    } = attributes(
      { size, color, strokeWidth, absoluteStrokeWidth, title },
      !!(rest['aria-label'] || rest['aria-labelledby']),
    );
    return h(
      'svg',
      {
        ...base,
        strokeWidth: width,
        strokeLinecap: cap,
        strokeLinejoin: join,
        ...rest,
        ref,
      },
      title ? h('title', null, title) : null,
      ...icon.map(([tag, props], key) => h(tag, { ...props, key })),
    );
  });
  Icon.displayName = name;
  return Icon;
}
export type IconComponent = ReturnType<typeof createIcon>;
