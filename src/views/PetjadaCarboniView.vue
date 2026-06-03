<!-- Carbon Footprint view: summary stats, Scope 1/2/3 cards, bar + line charts, and reduction targets table -->
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

    <!-- HERO BANNER -->
    <div class="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden mb-10">
      <img
        src="@/assets/petjada_de_carboni_banner.jpg"
        alt="Petjada de Carboni"
        class="w-full h-full object-cover object-center"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
        <span class="badge bg-white/20 text-white border border-white/30 mb-3 inline-block backdrop-blur-sm w-fit text-xs md:text-sm">
          {{ t('carbon.badge') }}
        </span>
        <h1 class="text-2xl md:text-5xl font-display font-bold text-white mb-1 md:mb-2">
          {{ t('carbon.title') }}
        </h1>
        <p class="text-white/80 text-sm md:text-lg">
          {{ t('carbon.subtitle') }}
        </p>
      </div>
    </div>

    <!-- Summary stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
      <div v-for="s in summary" :key="s.key" class="card text-center">
        <div class="text-2xl font-display font-bold" :class="s.color">{{ s.value }}</div>
        <div class="text-xs text-ikea-gray-dark mt-1">{{ s.label }}</div>
      </div>
    </div>

    <!-- Scope cards -->
    <div class="grid md:grid-cols-3 gap-6 mb-12">
      <div
        v-for="scope in scopes"
        :key="scope.key"
        class="card cursor-pointer group hover:border-ikea-blue/30"
        @click="openDialog(scope)"
      >
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="scope.bgClass">
            <component :is="scope.icon" class="w-5 h-5" :class="scope.iconClass" />
          </div>
          <span class="badge" :class="scope.badgeClass">{{ scope.label }}</span>
        </div>
        <h3 class="font-display font-bold text-ikea-text mb-2">{{ t(scope.titleKey) }}</h3>
        <p class="text-sm text-ikea-gray-dark leading-relaxed">{{ t(scope.descKey) }}</p>
        <div class="mt-4 pt-4 border-t border-gray-100">
          <div class="flex items-center justify-between">
            <span class="text-2xl font-display font-bold text-ikea-text">{{ scope.value }}</span>
            <span class="text-xs text-ikea-gray-dark">Mt CO₂e (2023)</span>
          </div>
          <!-- Progress bar showing each scope's share of total emissions -->
          <div class="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-700" :class="scope.barClass" :style="{ width: scope.pct + '%' }" />
          </div>
          <div class="text-xs text-ikea-gray-dark mt-1">{{ scope.pct }}% {{ t('carbon.summary.total') }}</div>
        </div>
        <div class="flex items-center gap-1 text-xs text-ikea-blue font-semibold mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          {{ t('dialog.more_info') }} <ArrowRight class="w-3 h-3" />
        </div>
      </div>
    </div>

    <!-- Chart -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 w-full">
      <!-- Bar chart: emissions by scope -->
      <div class="card w-full">
        <h3 class="font-display font-semibold text-ikea-text mb-4">{{ t('carbon.chart_title') }}</h3>
        <div style="position: relative; width: 100%; height: 300px;">
          <Bar :data="barChartData" :options="barOptions" :key="chartKey" />
        </div>
      </div>
      <!-- Line chart: total emissions trend over years -->
      <div class="card w-full">
        <h3 class="font-display font-semibold text-ikea-text mb-1">{{ t('carbon.chart_evolution') }}</h3>
        <p class="text-sm text-ikea-gray-dark mb-4">{{ t('carbon.chart_evolution_desc') }}</p>
        <div style="position: relative; width: 100%; height: 300px;">
          <Line :data="lineChartData" :options="lineOptions" :key="chartKey" />
        </div>
      </div>
    </div>

    <!-- Reduction targets table -->
    <div class="card">
      <h2 class="font-display font-bold text-xl text-ikea-text mb-4">{{ t('carbon.targets_title') }}</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('carbon.table_headers.scope') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('carbon.table_headers.target') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('carbon.table_headers.base') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('carbon.table_headers.year') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('carbon.table_headers.progress') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in targets" :key="row.scope" class="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 font-medium">{{ row.scope }}</td>
              <td class="py-3 px-4">{{ row.target }}</td>
              <td class="py-3 px-4 text-ikea-gray-dark">{{ row.base }}</td>
              <td class="py-3 px-4">{{ row.year }}</td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div class="h-full rounded-full bg-ikea-green" :style="{ width: row.progress + '%' }" />
                  </div>
                  <span class="text-xs font-semibold text-ikea-green w-8">{{ row.progress }}%</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Dialog -->
    <AppDialog
      v-model="dialog.open"
      :title="dialog.title"
      :subtitle="dialog.subtitle"
      :icon="dialog.icon"
      :color="dialog.color"
    >
      <p class="text-ikea-gray-dark leading-relaxed mb-4">{{ dialog.body }}</p>
      <!-- Optional bullet list of examples for the selected scope -->
      <ul v-if="dialog.examples" class="space-y-2">
        <li v-for="ex in dialog.examples" :key="ex" class="flex items-start gap-2 text-sm text-ikea-gray-dark">
          <span class="w-1.5 h-1.5 rounded-full bg-ikea-blue mt-1.5 shrink-0" />
          {{ ex }}
        </li>
      </ul>
    </AppDialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Bar, Line } from 'vue-chartjs'
import { Chart as ChartJS, BarElement, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler } from 'chart.js'
import { Factory, Zap, Globe, ArrowRight } from 'lucide-vue-next'
import AppDialog from '@/components/AppDialog.vue'

ChartJS.register(BarElement, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler)

const { t } = useI18n()

// Incremented on window resize to force chart re-renders
const chartKey = ref(0)

// Summary stats displayed at the top
const summary = computed(() => [
  { key: 'total', label: t('carbon.summary.total'), value: '25.4 Mt', color: 'text-ikea-text' },
  { key: 'scope1', label: t('carbon.summary.scope1'), value: '0.6 Mt', color: 'text-red-600' },
  { key: 'scope2', label: t('carbon.summary.scope2'), value: '0.4 Mt', color: 'text-ikea-blue' },
  { key: 'scope3', label: t('carbon.summary.scope3'), value: '24.4 Mt', color: 'text-ikea-green' },
])

// Carbon scope details (Scope 1, 2, 3) with styling and dialog content
const scopes = computed(() => [
  {
    key: 'scope1', label: t('carbon.summary.scope1'), titleKey: 'carbon.scope1_title', descKey: 'carbon.scope1_desc',
    icon: Factory, bgClass: 'bg-red-100', iconClass: 'text-red-600', badgeClass: 'bg-red-100 text-red-700',
    barClass: 'bg-red-500', value: '0.6', pct: 2.4,
    body: t('carbon.scope1_desc_plus'),
    examples: [t('carbon.scope1_example1'), t('carbon.scope1_example2'), t('carbon.scope1_example3'), t('carbon.scope1_example4')]
  },
  {
    key: 'scope2', label: t('carbon.summary.scope2'), titleKey: 'carbon.scope2_title', descKey: 'carbon.scope2_desc',
    icon: Zap, bgClass: 'bg-ikea-blue-light', iconClass: 'text-ikea-blue', badgeClass: 'badge-blue',
    barClass: 'bg-ikea-blue', value: '0.4', pct: 1.6,
    body: t('carbon.scope2_desc_plus'),
    examples: [t('carbon.scope2_example1'), t('carbon.scope2_example2'), t('carbon.scope2_example3')]
  },
  {
    key: 'scope3', label: t('carbon.summary.scope3'), titleKey: 'carbon.scope3_title', descKey: 'carbon.scope3_desc',
    icon: Globe, bgClass: 'bg-ikea-green-light', iconClass: 'text-ikea-green', badgeClass: 'badge-green',
    barClass: 'bg-ikea-green', value: '24.4', pct: 96,
    body: t('carbon.scope3_desc_plus'),
    examples: [t('carbon.scope3_example1'), t('carbon.scope3_example2'), t('carbon.scope3_example3'), t('carbon.scope3_example4'), t('carbon.scope3_example5')]
  },
])

// Progress targets for the reduction targets table
const targets = computed(() => [
  { scope: t('carbon.summary.scope1') + '+2', target: t('carbon.target.ab12'), base: '2016', year: '2030', progress: 68 },
  { scope: t('carbon.summary.scope3') + ' (upstream)', target: t('carbon.target.ab3'), base: '2016', year: '2030', progress: 35 },
  { scope: t('carbon.summary.scope3') + ' (downstream)', target: t('carbon.target.ab3'), base: '2016', year: '2030', progress: 28 },
  { scope: t('carbon.summary.scope4'), target: t('carbon.target.nzt'), base: '2019', year: '2050', progress: 24 },
])

// Bar chart data: emissions value per scope
const barChartData = computed(() => ({
  labels: [
    t('carbon.chart_labels.0'),
    t('carbon.chart_labels.1'),
    t('carbon.chart_labels.2'),
  ],
  datasets: [{
    label: t('carbon.dataset_label'),
    data: [0.6, 0.4, 24.4],
    backgroundColor: ['#EF4444', '#0058A3', '#007C5A'],
    borderRadius: 10,
    borderSkipped: false,
  }]
}))

// Line chart data: total emissions trend (Mt CO₂e) per year
const lineChartData = computed(() => ({
  labels: t('carbon.years'),
  datasets: [{
    label: t('carbon.timeline_label'),
    data: [33.2, 31.8, 30.5, 28.9, 26.4, 27.1, 26.0, 25.4],
    borderColor: '#0058A3',
    backgroundColor: 'rgba(0,88,163,0.08)',
    fill: true,
    tension: 0.4,
    pointRadius: 5,
    pointBackgroundColor: '#0058A3',
  }]
}))

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { beginAtZero: true, grid: { color: '#F5F5F0' } },
    x: { grid: { display: false } }
  }
}

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { grid: { color: '#F5F5F0' }, ticks: { callback: v => v + ' Mt' } },
    x: { grid: { display: false } }
  }
}

// Dialog state for the scope detail panel
const dialog = ref({ open: false, title: '', subtitle: '', icon: null, color: 'blue', body: '', examples: null })

function openDialog(scope) {
  dialog.value = {
    open: true,
    title: scope.label,
    subtitle: scope.value + ' Mt CO₂e',
    icon: scope.icon,
    color: 'green',
    body: scope.body,
    examples: scope.examples || null
  }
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