<!-- Home page: hero banner, key stats, executive summary highlights, section nav cards, and newsletter -->
<template>
  <div>
    <!-- Hero -->
    <section class="relative bg-gradient-to-br from-ikea-blue/70 via-ikea-blue-dark/70 to-[#001f3f] text-white overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <img src="@/assets/home_banner.avif" :alt="t('home.hero_alt')" class="w-full h-full object-cover"/>
        <div class="absolute top-10 right-20 w-64 h-64 rounded-full bg-ikea-yellow blur-3xl" />
        <div class="absolute bottom-0 left-10 w-96 h-96 rounded-full bg-ikea-green blur-3xl" />
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div class="max-w-2xl">
          <span class="badge bg-ikea-yellow/20 text-ikea-yellow border border-ikea-yellow/30 mb-6 inline-block">
            {{ t('home.ppp_badge') }}
          </span>
          <h1 class="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
            {{ t('home.hero_title') }}
          </h1>
          <p class="text-xl text-blue-200 mb-8 leading-relaxed">{{ t('home.hero_subtitle') }}</p>
          <RouterLink to="/canvi-climatic" class="btn-secondary">
            <ArrowRight class="w-5 h-5" />
            {{ t('home.hero_cta') }}
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="bg-ikea-yellow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="stat in stats" :key="stat.value" class="text-center">
            <div class="text-3xl md:text-4xl font-display font-bold text-ikea-text">{{ stat.value }}</div>
            <div class="text-sm font-medium text-ikea-text/70 mt-1">{{ t(stat.labelKey) }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Executive summary -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="badge-blue mb-4 inline-block">Informe 2023</span>
          <h2 class="section-title">{{ t('home.summary_title') }}</h2>
          <p class="text-ikea-gray-dark leading-relaxed text-lg">{{ t('home.summary_text') }}</p>
          <!-- Compliance framework tags -->
          <div class="mt-6 flex flex-wrap gap-3">
            <span v-for="tag in tags" :key="tag" class="badge-green">{{ tag }}</span>
          </div>
        </div>
        <!-- Highlight cards — click to open a detail dialog -->
        <div class="grid grid-cols-2 gap-4">
          <div v-for="item in highlights" :key="item.title"
            class="card cursor-pointer group"
            @click="openDialog(item)"
          >
            <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              :class="item.bgClass">
              <component :is="item.icon" class="w-5 h-5" :class="item.iconClass" />
            </div>
            <div class="font-display font-bold text-2xl text-ikea-text">{{ item.value }}</div>
            <div class="text-sm text-ikea-gray-dark mt-1">{{ t(item.title) }}</div>
            <div class="flex items-center gap-1 text-xs text-ikea-blue font-semibold mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              {{ t('dialog.more_info') }} <ArrowRight class="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Nav cards -->
    <section class="bg-ikea-gray">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 class="section-title text-center">{{ t('home.cards_title') }}</h2>
        <p class="section-subtitle text-center">{{ t('home.hero_subtitle') }}</p>
        <!-- One card per main section of the app -->
        <div class="grid md:grid-cols-3 gap-6 mt-8">
          <RouterLink
            v-for="card in navCards"
            :key="card.to"
            :to="card.to"
            class="card group hover:border-ikea-blue/30 hover:-translate-y-1 transition-all duration-200"
          >
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4" :class="card.bgClass">
              <component :is="card.icon" class="w-6 h-6" :class="card.iconClass" />
            </div>
            <h3 class="font-display font-bold text-xl text-ikea-text mb-2">{{ t(card.titleKey) }}</h3>
            <p class="text-ikea-gray-dark text-sm leading-relaxed">{{ t(card.descKey) }}</p>
            <div class="flex items-center gap-2 text-ikea-blue font-semibold text-sm mt-4">
              {{ t('home.explore') }} <ArrowRight class="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <NewsletterForm />
    </section>

    <!-- Detail dialog -->
    <AppDialog
      v-model="dialog.open"
      :title="dialog.title"
      :subtitle="dialog.subtitle"
      :icon="dialog.icon"
      color="blue"
    >
      <p class="text-ikea-gray-dark leading-relaxed">{{ dialog.body }}</p>
    </AppDialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ArrowRight, Leaf, Thermometer, Wind, BarChart3, TrendingDown, Sun, Target, Recycle } from 'lucide-vue-next'
import NewsletterForm from '@/components/NewsletterForm.vue'
import AppDialog from '@/components/AppDialog.vue'

const { t, locale } = useI18n()

// Top-level KPI stats shown in the yellow banner
const stats = [
  { value: '−24%', labelKey: 'home.stat1_label' },
  { value: '91%', labelKey: 'home.stat2_label' },
  { value: '2050', labelKey: 'home.stat3_label' },
  { value: '9.500+', labelKey: 'home.stat4_label' },
]

// Compliance framework labels displayed as tags
const tags = ['TCFD', 'GRI', 'Science Based Targets', 'Net Zero', 'Circular Economy']

// Key metric cards in the executive summary section
const highlights = [
  {
    icon: TrendingDown, value: '−24%', title: 'CO₂ vs 2016',
    bgClass: 'bg-ikea-green-light', iconClass: 'text-ikea-green',
    body: 'home.ct_desc1'
  },
  {
    icon: Sun, value: '91%', title: 'home.card_tittle2',
    bgClass: 'bg-yellow-100', iconClass: 'text-yellow-600',
    body: 'home.ct_desc2'  
  },
  {
    icon: Target, value: '2030', title: 'home.card_tittle3',
    bgClass: 'bg-ikea-blue-light', iconClass: 'text-ikea-blue',
    body: 'home.ct_desc3'
  },
  {
    icon: Recycle, value: '100%', title: 'home.card_tittle4',
    bgClass: 'bg-ikea-green-light', iconClass: 'text-ikea-green',
    body: 'home.ct_desc4'
  },
]

// Navigation cards linking to the three main report sections
const navCards = [
  { to: '/canvi-climatic', icon: Thermometer, bgClass: 'bg-red-100', iconClass: 'text-red-600', titleKey: 'home.climate_card_title', descKey: 'home.climate_card_desc' },
  { to: '/petjada-carboni', icon: Wind, bgClass: 'bg-ikea-blue-light', iconClass: 'text-ikea-blue', titleKey: 'home.carbon_card_title', descKey: 'home.carbon_card_desc' },
  { to: '/asg', icon: BarChart3, bgClass: 'bg-ikea-green-light', iconClass: 'text-ikea-green', titleKey: 'home.esg_card_title', descKey: 'home.esg_card_desc' },
]

// Dialog state for the highlight card detail panel
const dialog = ref({ open: false, title: '', subtitle: '', icon: null, body: '' })

function openDialog(item) {
  dialog.value = {
    open: true,
    title: t(item.title),
    subtitle: item.value,
    icon: item.icon,
    body: t(item.body)
  }
}
</script>