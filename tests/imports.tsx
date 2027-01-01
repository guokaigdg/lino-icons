import { createRef } from 'react';
import { h } from 'vue';
import { SunIcon } from 'lino-icons/react';
import ReactSun from 'lino-icons/react/sun';
import { MoonIcon } from 'lino-icons/vue';
import VueMoon from 'lino-icons/vue/moon';
import { type IconName, Sun, renderSvg } from 'lino-icons';
import { defineLinoIcons } from 'lino-icons/web';
import Monitor from 'lino-icons/icons/monitor';

const name: IconName = 'sun';
defineLinoIcons({ [name]: Sun });
renderSvg(Monitor, { color: 'currentColor' });
const element = (
  <SunIcon title="Day" size={36} strokeWidth={2} absoluteStrokeWidth ref={createRef<SVGSVGElement>()} />
);
const second = <ReactSun aria-label="Light" onClick={(event) => event.currentTarget.focus()} />;
h(MoonIcon, { size: 20, color: 'purple', strokeWidth: 2 });
h(VueMoon, { class: 'moon', title: 'Night' });
// @ts-expect-error nonexistent icon
const typo: IconName = 'lino-typo';
// @ts-expect-error sizes must be strings or numbers
const invalid = <SunIcon size={true} />;
