import { attributes, SVG_NS, type IconData } from './core.js';

/** Register just the symbols used by this page. Safe to import during SSR. */
export function defineLinoIcons(icons: Readonly<Record<string, IconData>>, tag = 'lino-icon') {
  if (typeof customElements === 'undefined' || customElements.get(tag)) return;
  class LinoElement extends HTMLElement {
    static observedAttributes = [
      'name',
      'size',
      'color',
      'stroke-width',
      'absolute-stroke-width',
      'label',
      'aria-label',
      'aria-labelledby',
      'aria-hidden',
    ];
    connectedCallback() {
      this.render();
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render();
    }
    private render() {
      const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' });
      const attr = (name: string) => this.getAttribute(name);
      const name = attr('name') || '';
      if (!Object.prototype.hasOwnProperty.call(icons, name)) {
        root.replaceChildren();
        return;
      }
      const svg = document.createElementNS(SVG_NS, 'svg');
      const props = attributes({
        color: attr('color') ?? undefined,
        size: attr('size') ?? 24,
        strokeWidth: attr('stroke-width') ?? 2,
        absoluteStrokeWidth: this.hasAttribute('absolute-stroke-width'),
        title: attr('label') ?? undefined,
      });
      for (const [key, value] of Object.entries(props))
        if (value !== undefined) svg.setAttribute(key, String(value));
      if (attr('aria-label') || attr('aria-labelledby') || attr('aria-hidden') === 'true') {
        svg.setAttribute('aria-hidden', 'true');
        svg.removeAttribute('role');
        svg.removeAttribute('aria-label');
      }
      svg.setAttribute('part', 'svg');
      for (const [tag, attrs] of icons[name]) {
        const child = document.createElementNS(SVG_NS, tag);
        for (const [key, value] of Object.entries(attrs)) child.setAttribute(key, value);
        svg.appendChild(child);
      }
      root.replaceChildren(svg);
    }
  }
  customElements.define(tag, LinoElement);
}
