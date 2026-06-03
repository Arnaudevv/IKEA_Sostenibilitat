<!-- Climate Change view: physical & transition risk lists, bar + doughnut charts, and climate scenarios -->
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

    <!-- HERO BANNER -->
    <div class="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden mb-10">
      <img
        src="@/assets/canvi_climatic_banner.avif"
        alt="Canvi Climàtic"
        class="w-full h-full object-cover object-center"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
        <span class="badge bg-white/20 text-white border border-white/30 mb-3 inline-block backdrop-blur-sm w-fit text-xs md:text-sm">
          {{ t('climate.badge') }}
        </span>
        <h1 class="text-2xl md:text-5xl font-display font-bold text-white mb-1 md:mb-2">
          {{ t('climate.title') }}
        </h1>
        <p class="text-white/80 text-sm md:text-lg">
          {{ t('climate.subtitle') }}
        </p>
      </div>
    </div>

    <!-- Risk cards -->
    <div class="grid md:grid-cols-2 gap-6 mb-12">
      <!-- Physical risks -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <Flame class="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h2 class="font-display font-bold text-lg text-ikea-text">{{ t('climate.physical_title') }}</h2>
            <p class="text-sm text-ikea-gray-dark">{{ t('climate.physical_desc') }}</p>
          </div>
        </div>
        <!-- Each risk item opens a detail dialog on click -->
        <ul class="space-y-3 mt-4">
          <li
            v-for="risk in physicalRisks"
            :key="risk.key"
            class="flex items-start gap-3 cursor-pointer group"
            @click="openDialog(risk)"
          >
            <span class="w-2 h-2 rounded-full mt-2 shrink-0" :class="severityColor(risk.severity)" />
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <span class="font-medium text-ikea-text text-sm">{{ risk.name }}</span>
                <span class="text-xs font-semibold px-2 py-0.5 rounded-full" :class="severityBadge(risk.severity)">
                  {{ risk.severity }}
                </span>
              </div>
              <p class="text-xs text-ikea-gray-dark mt-0.5">{{ risk.desc }}</p>
            </div>
            <ArrowRight class="w-4 h-4 text-ikea-blue shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </li>
        </ul>
      </div>

      <!-- Transition risks -->
      <div class="card">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-ikea-blue-light rounded-xl flex items-center justify-center">
            <RefreshCw class="w-5 h-5 text-ikea-blue" />
          </div>
          <div>
            <h2 class="font-display font-bold text-lg text-ikea-text">{{ t('climate.transition_title') }}</h2>
            <p class="text-sm text-ikea-gray-dark">{{ t('climate.transition_desc') }}</p>
          </div>
        </div>
        <ul class="space-y-3 mt-4">
          <li
            v-for="risk in transitionRisks"
            :key="risk.key"
            class="flex items-start gap-3 cursor-pointer group"
            @click="openDialog(risk)"
          >
            <span class="w-2 h-2 rounded-full mt-2 shrink-0" :class="severityColor(risk.severity)" />
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <span class="font-medium text-ikea-text text-sm">{{ risk.name }}</span>
                <span class="text-xs font-semibold px-2 py-0.5 rounded-full" :class="severityBadge(risk.severity)">
                  {{ risk.severity }}
                </span>
              </div>
              <p class="text-xs text-ikea-gray-dark mt-0.5">{{ risk.desc }}</p>
            </div>
            <ArrowRight class="w-4 h-4 text-ikea-blue shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </li>
        </ul>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 w-full">
      <!-- Bar chart: physical risk levels -->
      <div class="card w-full">
        <h3 class="font-display font-semibold text-ikea-text mb-4">{{ t('climate.chart_physical') }}</h3>
        <div style="position: relative; width: 100%; height: 300px;">
          <Bar :data="physicalChartData" :options="chartOptions" :key="chartKey" />
        </div>
      </div>
      <!-- Doughnut chart: transition risk distribution -->
      <div class="card w-full">
        <h3 class="font-display font-semibold text-ikea-text mb-4">{{ t('climate.chart_transition') }}</h3>
        <div style="position: relative; width: 100%; height: 300px;">
          <Doughnut :data="transitionChartData" :options="doughnutOptions" :key="chartKey" />
        </div>
      </div>
    </div>

    <!-- Scenarios -->
    <div class="card">
      <h2 class="font-display font-bold text-xl text-ikea-text mb-6">{{ t('climate.scenarios_title') }}</h2>
      <!-- Optimistic / moderate / pessimistic temperature scenarios -->
      <div class="grid md:grid-cols-3 gap-4">
        <div v-for="sc in scenarios" :key="sc.key" class="rounded-xl p-4" :class="sc.bgClass">
          <div class="font-display font-bold text-lg mb-1" :class="sc.textClass">{{ sc.name }}</div>
          <div class="text-xs font-semibold uppercase tracking-wide mb-2 opacity-70" :class="sc.textClass">{{ sc.temp }}</div>
          <p class="text-sm text-ikea-text/80">{{ sc.desc }}</p>
        </div>
      </div>
    </div>

    <!-- Detail dialog -->
    <AppDialog
      v-model="dialog.open"
      :title="dialog.title"
      :subtitle="dialog.subtitle"
      :icon="dialog.icon"
      :color="dialog.color"
    >
      <p class="text-ikea-gray-dark leading-relaxed mb-4">{{ dialog.body }}</p>
      <!-- Optional financial impact block -->
      <div v-if="dialog.impact" class="bg-gray-50 rounded-xl p-4">
        <p class="text-xs font-semibold uppercase tracking-wide text-ikea-gray-dark mb-1">{{ t('dialog.financial_impact') }}</p>
        <p class="font-display font-bold text-ikea-text">{{ dialog.impact }}</p>
      </div>
    </AppDialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Bar, Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend } from 'chart.js'
import { Flame, RefreshCw, ArrowRight } from 'lucide-vue-next'
import AppDialog from '@/components/AppDialog.vue'

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend)

const { t } = useI18n()

// Incremented on window resize to force chart re-renders
const chartKey = ref(0)

// Physical climate risks with severity, descriptions, and dialog content
const physicalRisks = computed(() => [
  { 
    key: 'floods', 
    name: t('climate.physical_risks.floods'), 
    severity: t('climate.severity_high'), 
    desc: t('climate.physical_risks.floods_desc'),
    body: t('climate.physical_risks.floods_body'),
    impact: t('climate.physical_risks.floods_impact'),
    icon: Flame, 
    color: 'blue' 
  },
  { 
    key: 'heat', 
    name: t('climate.physical_risks.heat'), 
    severity: t('climate.severity_medium'), 
    desc: t('climate.physical_risks.heat_desc'),
    body: t('climate.physical_risks.heat_body'),
    impact: t('climate.physical_risks.heat_impact'),
    icon: Flame, 
    color: 'blue' 
  },
  { 
    key: 'drought', 
    name: t('climate.physical_risks.drought'), 
    severity: t('climate.severity_medium'), 
    desc: t('climate.physical_risks.drought_desc'),
    body: t('climate.physical_risks.drought_body'),
    impact: t('climate.physical_risks.drought_impact'),
    icon: Flame, 
    color: 'blue' 
  },
  { 
    key: 'storms', 
    name: t('climate.physical_risks.storms'), 
    severity: t('climate.severity_low'), 
    desc: t('climate.physical_risks.storms_desc'),
    body: t('climate.physical_risks.storms_body'),
    impact: t('climate.physical_risks.storms_impact'),
    icon: Flame, 
    color: 'blue' 
  },
])

// Transition risks (regulatory, market, technology) with dialog content
const transitionRisks = computed(() => [
  { 
    key: 'carbon_price', 
    name: t('climate.transition_risks.carbon_price'), 
    severity: t('climate.severity_high'), 
    desc: t('climate.transition_risks.carbon_price_desc'),
    body: t('climate.transition_risks.carbon_price_body'),
    impact: t('climate.transition_risks.carbon_price_impact'),
    icon: RefreshCw, 
    color: 'blue' 
  },
  { 
    key: 'regulation', 
    name: t('climate.transition_risks.regulation'), 
    severity: t('climate.severity_high'), 
    desc: t('climate.transition_risks.regulation_desc'),
    body: t('climate.transition_risks.regulation_body'),
    impact: t('climate.transition_risks.regulation_impact'),
    icon: RefreshCw, 
    color: 'blue' 
  },
  { 
    key: 'consumer', 
    name: t('climate.transition_risks.consumer'), 
    severity: t('climate.severity_medium'), 
    desc: t('climate.transition_risks.consumer_desc'),
    body: t('climate.transition_risks.consumer_body'),
    impact: t('climate.transition_risks.consumer_impact'),
    icon: RefreshCw, 
    color: 'blue' 
  },
  { 
    key: 'technology', 
    name: t('climate.transition_risks.technology'), 
    severity: t('climate.severity_low'), 
    desc: t('climate.transition_risks.technology_desc'),
    body: t('climate.transition_risks.technology_body'),
    impact: t('climate.transition_risks.technology_impact'),
    icon: RefreshCw, 
    color: 'blue' 
  },
])

// Climate scenarios: optimistic, moderate, pessimistic
const scenarios = computed(() => [
  { 
    key: 'optimistic',
    name: t('climate.scenarios.optimistic'), 
    temp: t('climate.scenarios.optimistic_temp'), 
    desc: t('climate.scenarios.optimistic_desc'),
    bgClass: 'bg-ikea-green-light', 
    textClass: 'text-ikea-green' 
  },
  { 
    key: 'moderate',
    name: t('climate.scenarios.moderate'), 
    temp: t('climate.scenarios.moderate_temp'), 
    desc: t('climate.scenarios.moderate_desc'),
    bgClass: 'bg-yellow-50', 
    textClass: 'text-yellow-700' 
  },
  { 
    key: 'pessimistic',
    name: t('climate.scenarios.pessimistic'), 
    temp: t('climate.scenarios.pessimistic_temp'), 
    desc: t('climate.scenarios.pessimistic_desc'),
    bgClass: 'bg-red-50', 
    textClass: 'text-red-700' 
  },
])

// Bar chart data: physical risk impact scores
const physicalChartData = computed(() => ({
  labels: [
    t('climate.physical_risks.floods'),
    t('climate.physical_risks.heat'),
    t('climate.physical_risks.drought'),
    t('climate.physical_risks.storms'),
  ],
  datasets: [{
    label: t('climate.risk_level'),
    data: [4.2, 3.5, 3.2, 2.1],
    backgroundColor: ['#EF4444', '#F97316', '#EAB308', '#6B7280'],
    borderRadius: 8,
    borderSkipped: false,
  }]
}))

// Doughnut chart data: transition risk weight distribution
const transitionChartData = computed(() => ({
  labels: [
    t('climate.transition_risks.carbon_price'),
    t('climate.transition_risks.regulation'),
    t('climate.transition_risks.consumer'),
    t('climate.transition_risks.technology'),
  ],
  datasets: [{
    data: [35, 30, 22, 13],
    backgroundColor: ['#0058A3', '#007C5A', '#FFDA1A', '#929292'],
    borderWidth: 0,
    hoverOffset: 8,
  }]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { beginAtZero: true, max: 5, grid: { color: '#F5F5F0' } },
    x: { grid: { display: false } }
  }
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } } },
  cutout: '65%',
}

// Dialog state for the risk detail panel
const dialog = ref({ open: false, title: '', subtitle: '', icon: null, color: 'blue', body: '', impact: '' })

function openDialog(risk) {
  dialog.value = {
    open: true,
    title: risk.name,
    subtitle: risk.severity,
    icon: risk.icon,
    color: 'blue',
    body: risk.body,
    impact: risk.impact || null
  }
}

// Maps a severity string to a dot color class
function severityColor(s) {
  const high = t('climate.severity_high')
  const medium = t('climate.severity_medium')
  const low = t('climate.severity_low')
  return { 
    [high]: 'bg-red-500', 
    [medium]: 'bg-yellow-400', 
    [low]: 'bg-green-400' 
  }[s] || 'bg-gray-400'
}

// Maps a severity string to a badge color class
function severityBadge(s) {
  const high = t('climate.severity_high')
  const medium = t('climate.severity_medium')
  const low = t('climate.severity_low')
  return {
    [high]: 'bg-red-100 text-red-700',
    [medium]: 'bg-yellow-100 text-yellow-700',
    [low]: 'bg-green-100 text-green-700'
  }[s] || 'bg-gray-100 text-gray-600'
}

function handleResize() {
  chartKey.value++
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>