<!-- Reusable modal dialog component used across all views to show detail panels -->
<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @click.self="emit('update:modelValue', false)"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" />

        <!-- Panel -->
        <div
          class="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
          role="dialog"
          :aria-labelledby="titleId"
        >
          <!-- Header -->
          <div class="flex items-start justify-between p-6 border-b border-gray-100">
            <div class="flex items-center gap-3">
              <!-- Optional icon, colored based on the `color` prop -->
              <div
                v-if="icon"
                class="w-10 h-10 rounded-xl flex items-center justify-center"
                :class="iconBgClass"
              >
                <component :is="icon" class="w-5 h-5" :class="iconColorClass" />
              </div>
              <div>
                <h3 :id="titleId" class="font-display font-bold text-ikea-text text-lg leading-tight">
                  {{ title }}
                </h3>
                <p v-if="subtitle" class="text-ikea-gray-dark text-sm mt-0.5">{{ subtitle }}</p>
              </div>
            </div>
            <!-- Close button -->
            <button
              @click="emit('update:modelValue', false)"
              class="p-2 rounded-lg hover:bg-gray-100 text-ikea-gray-dark hover:text-ikea-text transition-colors ml-4 shrink-0"
              :aria-label="t('dialog.close')"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <!-- Content slot -->
          <div class="p-6">
            <slot />
          </div>

          <!-- Footer slot -->
          <div v-if="$slots.footer" class="px-6 pb-6 pt-0">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { X } from 'lucide-vue-next'

const { t } = useI18n()

// Props: v-model controls visibility; color drives icon theming (blue | green | yellow)
const props = defineProps({
  modelValue: { type: Boolean, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  icon: { type: [Object, Function], default: null },
  color: { type: String, default: 'blue' } // blue | green | yellow
})

const emit = defineEmits(['update:modelValue'])

// Unique ID for aria-labelledby accessibility
const titleId = computed(() => `dialog-title-${Math.random().toString(36).slice(2, 7)}`)

// Background class for the icon container based on color prop
const iconBgClass = computed(() => ({
  blue: 'bg-ikea-blue-light',
  green: 'bg-ikea-green-light',
  yellow: 'bg-yellow-100',
}[props.color]))

// Icon color class based on color prop
const iconColorClass = computed(() => ({
  blue: 'text-ikea-blue',
  green: 'text-ikea-green',
  yellow: 'text-yellow-600',
}[props.color]))
</script>

<style scoped>
.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.25s ease;
}
.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
.dialog-enter-active .relative,
.dialog-leave-active .relative {
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.dialog-enter-from .relative {
  transform: scale(0.95) translateY(10px);
  opacity: 0;
}
.dialog-leave-to .relative {
  transform: scale(0.95);
  opacity: 0;
}
</style>