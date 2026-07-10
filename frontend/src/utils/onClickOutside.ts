import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function onClickOutside(target: Ref<HTMLElement | null>, handler: () => void) {
  function listener(event: MouseEvent) {
    if (target.value && !target.value.contains(event.target as Node)) {
      handler()
    }
  }

  onMounted(() => document.addEventListener('click', listener, true))
  onBeforeUnmount(() => document.removeEventListener('click', listener, true))
}
