<!-- ESG (Environmental, Social, Governance) view: dimension cards, radar + bar charts, and targets table -->
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

    <!-- HERO BANNER -->
    <div class="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden mb-10">
      <img
        src="@/assets/asg_banner.jpg"
        alt="ASG"
        class="w-full h-full object-cover object-center"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
        <span class="badge bg-white/20 text-white border border-white/30 mb-3 inline-block backdrop-blur-sm w-fit text-xs md:text-sm">
          {{ t('esg.badge') }}
        </span>
        <h1 class="text-2xl md:text-5xl font-display font-bold text-white mb-1 md:mb-2">
          {{ t('esg.title') }}
        </h1>
        <p class="text-white/80 text-sm md:text-lg">
          {{ t('esg.subtitle') }}
        </p>
      </div>
    </div>

    <!-- ASG Dimensions -->
    <div class="grid md:grid-cols-3 gap-6 mb-12">
      <!-- Environmental -->
      <div
        class="card cursor-pointer group hover:border-ikea-green/30"
        @click="openDialog('env')"
      >
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-ikea-green-light rounded-xl flex items-center justify-center">
            <Leaf class="w-5 h-5 text-ikea-green" />
          </div>
          <h3 class="font-display font-bold text-ikea-text">{{ t('esg.env_title') }}</h3>
        </div>
        <p class="text-sm text-ikea-gray-dark leading-relaxed mb-4">{{ t('esg.env_desc') }}</p>
        <!-- Key metrics for the Environmental dimension -->
        <div class="space-y-2">
          <div v-for="(value, key) in envItems" :key="key" class="flex items-center justify-between text-sm">
            <span class="text-ikea-gray-dark">{{ value }}</span>
            <span class="font-bold text-ikea-green">{{ envValues[key] }}</span>
          </div>
        </div>
        <div class="flex items-center gap-1 text-xs text-ikea-green font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
          {{ t('dialog.more_info') }} <ArrowRight class="w-3 h-3" />
        </div>
      </div>

      <!-- Social -->
      <div
        class="card cursor-pointer group hover:border-ikea-blue/30"
        @click="openDialog('social')"
      >
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-ikea-blue-light rounded-xl flex items-center justify-center">
            <Users class="w-5 h-5 text-ikea-blue" />
          </div>
          <h3 class="font-display font-bold text-ikea-text">{{ t('esg.social_title') }}</h3>
        </div>
        <p class="text-sm text-ikea-gray-dark leading-relaxed mb-4">{{ t('esg.social_desc') }}</p>
        <!-- Key metrics for the Social dimension -->
        <div class="space-y-2">
          <div v-for="(value, key) in socialItems" :key="key" class="flex items-center justify-between text-sm">
            <span class="text-ikea-gray-dark">{{ value }}</span>
            <span class="font-bold text-ikea-blue">{{ socialValues[key] }}</span>
          </div>
        </div>
        <div class="flex items-center gap-1 text-xs text-ikea-blue font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
          {{ t('dialog.more_info') }} <ArrowRight class="w-3 h-3" />
        </div>
      </div>

      <!-- Governance -->
      <div
        class="card cursor-pointer group hover:border-yellow-500/30"
        @click="openDialog('gov')"
      >
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
            <Gavel class="w-5 h-5 text-yellow-600" />
          </div>
          <h3 class="font-display font-bold text-ikea-text">{{ t('esg.gov_title') }}</h3>
        </div>
        <p class="text-sm text-ikea-gray-dark leading-relaxed mb-4">{{ t('esg.gov_desc') }}</p>
        <!-- Key metrics for the Governance dimension -->
        <div class="space-y-2">
          <div v-for="(value, key) in govItems" :key="key" class="flex items-center justify-between text-sm">
            <span class="text-ikea-gray-dark">{{ value }}</span>
            <span class="font-bold" style="color: #F59E0B;">{{ govValues[key] }}</span>
          </div>
        </div>
        <div class="flex items-center gap-1 text-xs font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-opacity" style="color: #F59E0B;">
          {{ t('dialog.more_info') }} <ArrowRight class="w-3 h-3" />
        </div>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
      <!-- Radar chart: environmental performance across categories -->
      <div class="card">
        <h3 class="font-display font-semibold text-ikea-text mb-4">{{ t('esg.chart_env') }}</h3>
        <div style="position: relative; width: 100%; height: 300px;">
          <Radar :data="radarChartData" :options="radarOptions" :key="chartKey" />
        </div>
      </div>
      <!-- Bar chart: social KPIs achieved vs target -->
      <div class="card">
        <h3 class="font-display font-semibold text-ikea-text mb-4">{{ t('esg.chart_social') }}</h3>
        <div style="position: relative; width: 100%; height: 300px;">
          <Bar :data="socialChartData" :options="barOptions" :key="chartKey" />
        </div>
      </div>
    </div>

    <!-- Targets table -->
    <div class="card">
      <h2 class="font-display font-bold text-xl text-ikea-text mb-4">{{ t('esg.targets_title') }}</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('esg.table_headers.dimension') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('esg.table_headers.objective') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('esg.table_headers.year') }}</th>
              <th class="text-left py-3 px-4 font-display font-semibold text-ikea-text">{{ t('esg.table_headers.progress') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="target in targets" :key="target.dim" class="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              <td class="py-3 px-4 font-medium">{{ target.dim }}</td>
              <td class="py-3 px-4">{{ target.objective }}</td>
              <td class="py-3 px-4 text-ikea-gray-dark">{{ target.year }}</td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-2">
                  <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div class="h-full rounded-full" :class="target.color" :style="{ width: target.progress + '%' }" />
                  </div>
                  <span class="text-xs font-semibold" :class="target.textColor">{{ target.progress }}%</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detail dialog -->
    <AppDialog
      :model-value="dialogOpen"
      :title="dialogData.title"
      :subtitle="dialogData.subtitle"
      :icon="dialogData.icon"
      :color="dialogData.color"
      @update:model-value="dialogOpen = $event"
    >
      <p class="text-ikea-gray-dark leading-relaxed mb-4">{{ dialogData.body }}</p>
      <!-- Bullet list of detail points for the selected ESG dimension -->
      <ul v-if="dialogData.details" class="space-y-2">
        <li v-for="detail in dialogData.details" :key="detail" class="flex items-start gap-2 text-sm text-ikea-gray-dark">
          <span class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" :class="dialogData.dotColor" />
          {{ detail }}
        </li>
      </ul>
    </AppDialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Bar, Radar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js'
import { Leaf, Users, Gavel, ArrowRight } from 'lucide-vue-next'
import AppDialog from '@/components/AppDialog.vue'

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

const { t, locale } = useI18n()

// Incremented on window resize to force chart re-renders
const chartKey = ref(0)

// Controls visibility of the detail dialog
const dialogOpen = ref(false)

// Environmental dimension: metric labels from i18n and their static values
const envItems = computed(() => {
  const messages = useI18n().messages.value
  return messages[locale.value].esg.env_items
})
const envValues = {
  biodiversity: '100k+ ha',
  waste: '91%',
  water: '30%'
}

// Detail bullet points for the Environmental dialog
const envDetails = computed(() => {
  const messages = useI18n().messages.value
  const detailsObj = messages[locale.value].esg.env_details
  return Object.values(detailsObj)
})

// Social dimension: metric labels from i18n and their static values
const socialItems = computed(() => {
  const messages = useI18n().messages.value
  return messages[locale.value].esg.social_items
})
const socialValues = {
  employees: '160k+',
  women_leadership: '45%',
  satisfaction: '82%'
}

// Detail bullet points for the Social dialog
const socialDetails = computed(() => {
  const messages = useI18n().messages.value
  const detailsObj = messages[locale.value].esg.social_details
  return Object.values(detailsObj)
})

// Governance dimension: metric labels from i18n and their static values
const govItems = computed(() => {
  const messages = useI18n().messages.value
  return messages[locale.value].esg.gov_items
})
const govValues = {
  salary_transparency: '✓',
  audit: '✓',
  ethics: '✓'
}

// Detail bullet points for the Governance dialog
const govDetails = computed(() => {
  const messages = useI18n().messages.value
  const detailsObj = messages[locale.value].esg.gov_details
  return Object.values(detailsObj)
})

// Radar chart: environmental performance (actual vs target)
const radarChartData = computed(() => ({
  labels: [
    t('esg.radar_labels.0'),
    t('esg.radar_labels.1'),
    t('esg.radar_labels.2'),
    t('esg.radar_labels.3'),
    t('esg.radar_labels.4'),
  ],
  datasets: [
    {
      label: t('esg.radar_2023'),
      data: [91, 91, 78, 85, 70],
      backgroundColor: 'rgba(0, 124, 90, 0.15)',
      borderColor: '#007C5A',
      pointBackgroundColor: '#007C5A',
      pointRadius: 5,
      borderWidth: 2,
    },
    {
      label: t('esg.radar_target'),
      data: [100, 100, 90, 100, 100],
      backgroundColor: 'rgba(0, 88, 163, 0.08)',
      borderColor: '#0058A3',
      pointBackgroundColor: '#0058A3',
      pointRadius: 5,
      borderWidth: 2,
      borderDash: [5, 5],
    }
  ]
}))

const radarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    r: {
      beginAtZero: true,
      max: 100,
      ticks: { stepSize: 25, font: { size: 11 }, backdropColor: 'transparent' },
      grid: { color: '#E5E5E0' },
      pointLabels: { font: { size: 11 } }
    }
  },
  plugins: {
    legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } }
  }
}

// Bar chart: social KPIs achieved vs target across five categories
const socialChartData = computed(() => ({
  labels: [
    t('esg.social_chart_labels.0'),
    t('esg.social_chart_labels.1'),
    t('esg.social_chart_labels.2'),
    t('esg.social_chart_labels.3'),
    t('esg.social_chart_labels.4'),
  ],
  datasets: [
    {
      label: t('esg.social_achieved'),
      data: [45, 82, 78, 90, 68],
      backgroundColor: '#0058A3',
      borderRadius: 8,
      borderSkipped: false,
    },
    {
      label: t('esg.radar_target'),
      data: [50, 90, 90, 100, 80],
      backgroundColor: 'rgba(0, 88, 163, 0.2)',
      borderRadius: 8,
      borderSkipped: false,
    }
  ]
}))

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { position: 'bottom', labels: { padding: 16, font: { size: 12 } } }
  },
  scales: {
    y: { beginAtZero: true, max: 100, grid: { color: '#F5F5F0' }, ticks: { callback: v => v + '%' } },
    x: { grid: { display: false } }
  }
}

// ESG targets with progress for the table
const targets = computed(() => [
  { dim: t('esg.env_title'), objective: t('esg.obj_desc_ma'), year: '2030', progress: 65, color: 'bg-ikea-green', textColor: 'text-ikea-green' },
  { dim: t('esg.social_title'), objective: t('esg.obj_desc_soc'), year: '2025', progress: 72, color: 'bg-ikea-blue', textColor: 'text-ikea-blue' },
  { dim: t('esg.gov_title'), objective: t('esg.obj_desc_gov'), year: '2024', progress: 92, color: 'bg-yellow-400', textColor: 'text-yellow-600' },
  { dim: 'General', objective: 'People & Planet Positive 100%', year: '2030', progress: 58, color: 'bg-ikea-text', textColor: 'text-ikea-text' },
])

// Dialog content state
const dialogData = ref({
  title: '',
  subtitle: '',
  icon: null,
  color: 'blue',
  body: '',
  details: null,
  dotColor: ''
})

// Opens the dialog with data for the selected ESG dimension (env | social | gov)
function openDialog(type) {
  let dim
  switch (type) {
    case 'env':
      dim = {
        title: t('esg.env_title'),
        icon: Leaf,
        color: 'green',
        body: t('esg.env_body'),
        details: envDetails.value,
        dotColor: 'bg-ikea-green'
      }
      break
    case 'social':
      dim = {
        title: t('esg.social_title'),
        icon: Users,
        color: 'blue',
        body: t('esg.social_body'),
        details: socialDetails.value,
        dotColor: 'bg-ikea-blue'
      }
      break
    case 'gov':
      dim = {
        title: t('esg.gov_title'),
        icon: Gavel,
        color: 'yellow',
        body: t('esg.gov_body'),
        details: govDetails.value,
        dotColor: 'bg-yellow-400'
      }
      break
    default: return
  }

  dialogData.value = {
    title: dim.title,
    subtitle: envValues.biodiversity,
    icon: dim.icon,
    color: dim.color,
    body: dim.body,
    details: dim.details,
    dotColor: dim.dotColor
  }
  dialogOpen.value = true
}

function handleResize() {
  chartKey.value++
}

onMounted(() => window.addEventListener('resize', handleResize))
onUnmounted(() => window.removeEventListener('resize', handleResize))
</script>