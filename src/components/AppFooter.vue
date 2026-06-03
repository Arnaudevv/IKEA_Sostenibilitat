<!-- Site footer: brand info, navigation links, and data sources -->
<template>
  <footer class="bg-ikea-text text-white mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-9 h-9 bg-ikea-blue rounded-lg flex items-center justify-center">
              <img src="@/assets/logo.png" alt="Logo IKEA" class="w-6 h-6 object-contain" />
            </div>
            <span class="font-display font-bold text-lg">{{ t('footer.brand_text') }}</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">{{ t('footer.desc') }}</p>
        </div>

        <!-- Nav links -->
        <div>
          <h4 class="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">
            {{ t('footer.links_title') }}
          </h4>
          <ul class="space-y-2">
            <li v-for="link in navLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="text-gray-300 hover:text-white text-sm flex items-center gap-2 transition-colors"
              >
                <component :is="link.icon" class="w-3.5 h-3.5" />
                {{ t(link.label) }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Fonts -->
        <div>
          <h4 class="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">{{ t('footer.sources_title') }}</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li v-for="(source, idx) in sources" :key="idx" class="flex items-start gap-2">
              <ExternalLink class="w-3.5 h-3.5 mt-0.5 shrink-0" />
              {{ source }}
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-700 mt-10 pt-6 text-center">
        <p class="text-gray-500 text-xs">{{ t('footer.legal') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Leaf, Thermometer, Wind, BarChart3, ExternalLink } from 'lucide-vue-next'

const { t, locale } = useI18n()

// Internal navigation links mirroring the main router routes
const navLinks = [
  { to: '/', label: 'nav.home', icon: Leaf },
  { to: '/canvi-climatic', label: 'nav.climate', icon: Thermometer },
  { to: '/petjada-carboni', label: 'nav.carbon', icon: Wind },
  { to: '/asg', label: 'nav.esg', icon: BarChart3 },
]

// Data sources list pulled from i18n messages as an array
const sources = computed(() => {
  const messages = useI18n().messages.value
  const sourceObj = messages[locale.value].footer.sources
  // Convertir objeto con claves numéricas a array
  return Object.values(sourceObj)
})
</script>