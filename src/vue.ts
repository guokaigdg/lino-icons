import { defineComponent, h, type DefineComponent, type SVGAttributes } from 'vue';
import { attributes, type IconData, type IconOptions } from './core.js';
export type IconProps = IconOptions & Omit<SVGAttributes, keyof IconOptions>;
export type IconComponent = DefineComponent<IconProps>;

export function createIcon(name: string, icon: IconData): IconComponent {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: {
      size: [Number, String],
      color: String,
      strokeWidth: [Number, String],
      absoluteStrokeWidth: Boolean,
      title: String,
    },
    setup(props, { attrs }) {
      return () =>
        h(
          'svg',
          {
            ...attributes(props, !!(attrs['aria-label'] || attrs['aria-labelledby'])),
            ...attrs,
          },
          [
            props.title ? h('title', props.title) : null,
            ...icon.map(([tag, props]) => h(tag, { ...props })),
          ],
        );
    },
  }) as IconComponent;
}
