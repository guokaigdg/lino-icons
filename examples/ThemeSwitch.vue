<script setup lang="ts">
import { SunIcon, MoonIcon, MonitorIcon } from 'lino-icons/vue';

type Mode = 'light' | 'dark' | 'system';
defineProps<{ mode: Mode }>();
const emit = defineEmits<{ 'update:mode': [value: Mode] }>();
const modes = [
  { value: 'light', label: '浅色模式', icon: SunIcon },
  { value: 'dark', label: '深色模式', icon: MoonIcon },
  { value: 'system', label: '跟随系统', icon: MonitorIcon },
] as const;
</script>

<template>
  <div class="theme-switch" role="group" aria-label="外观">
    <button
      v-for="item in modes"
      :key="item.value"
      type="button"
      :aria-pressed="mode === item.value"
      :aria-label="item.label"
      :title="item.label"
      @click="emit('update:mode', item.value)"
    >
      <component :is="item.icon" :size="18" />
    </button>
  </div>
</template>

<style scoped>
.theme-switch {
  display: inline-flex;
  gap: 2px;
  padding: 4px;
  background: Canvas;
  border: 1px solid #8885;
  border-radius: 50px;
}
button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  background: none;
  color: CanvasText;
  cursor: pointer;
}
button[aria-pressed='true'] {
  color: white;
  background: #5551ed;
}
</style>
