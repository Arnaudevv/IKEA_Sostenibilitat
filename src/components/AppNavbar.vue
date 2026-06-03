<!-- Sticky top navigation bar with logo, route links, and language toggle (ca / es) -->
<template>
  <header
    class="sticky top-0 z-50 transition-all duration-300 bg-white border-b border-gray-100"
    :class="{ 'nav-scrolled': scrolled }"
  >
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-3 group min-w-fit">
          <div class="w-10 h-10 bg-ikea-blue rounded-lg flex items-center justify-center shadow-sm group-hover:bg-ikea-blue-dark transition-colors shrink-0">
            <img src="@/assets/logo.png" alt="Logo IKEA" class="w-6 h-6 object-contain" />
          </div>
          <div class="hidden sm:block">
            <span class="font-display font-bold text-ikea-text text-lg leading-tight block">IKEA</span>
            <span class="text-ikea-gray-dark text-xs uppercase tracking-widest">{{ t('nav.brand_subtitle') }}</span>
          </div>
        </RouterLink>

        <!-- Desktop nav -->
        <div class="hidden md:flex items-center gap-1 flex-1 justify-center">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-display font-medium text-ikea-gray-dark hover:text-ikea-blue hover:bg-ikea-blue-light transition-all duration-150"
            active-class="!text-ikea-blue !bg-ikea-blue-light"
          >
            <component :is="link.icon" class="w-4 h-4 text-current" />
            {{ t(link.label) }}
          </RouterLink>
        </div>

        <!-- Mobile nav icons (only icons, no text) -->
        <div class="flex md:hidden items-center gap-1 flex-1 justify-center">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="p-2 rounded-lg text-ikea-gray-dark hover:text-ikea-blue hover:bg-ikea-blue-light transition-all duration-150"
            active-class="!text-ikea-blue !bg-ikea-blue-light"
            :title="t(link.label)"
          >
            <component :is="link.icon" class="w-5 h-5 text-current" />
          </RouterLink>
        </div>

        <!-- Right section: Language + Mobile menu button -->
        <div class="flex items-center gap-2 md:gap-3 ml-auto">
          <!-- Language toggle -->
          <div class="flex items-center gap-1 bg-gray-100 rounded-lg p-1 shrink-0">
            <button
              v-for="lang in ['ca', 'es']"
              :key="lang"
              @click="setLocale(lang)"
              class="px-3 py-1 rounded text-xs font-semibold transition-all duration-150 uppercase"
              :class="locale === lang
                ? 'bg-ikea-blue text-white shadow-sm'
                : 'text-ikea-gray-dark hover:text-ikea-blue'"
            >
              {{ lang }}
            </button>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Leaf, Thermometer, Wind, BarChart3 } from 'lucide-vue-next'

const { t, locale } = useI18n()

// Route definitions for all main sections
const navLinks = [
  { to: '/', label: 'nav.home', icon: Leaf },
  { to: '/canvi-climatic', label: 'nav.climate', icon: Thermometer },
  { to: '/petjada-carboni', label: 'nav.carbon', icon: Wind },
  { to: '/asg', label: 'nav.esg', icon: BarChart3 },
]

// Tracks whether the page has been scrolled to apply a shadow style
const scrolled = ref(false)

// Switches the active i18n locale
function setLocale(lang) {
  locale.value = lang
}

function handleScroll() {
  scrolled.value = window.scrollY > 10
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>