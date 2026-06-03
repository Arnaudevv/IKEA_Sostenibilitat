<!-- Newsletter subscription form with name, email, topic selection, and success state -->
<template>
  <div class="bg-ikea-blue-light rounded-2xl p-8">
    <div class="max-w-md mx-auto text-center">
      <div class="w-12 h-12 bg-ikea-blue rounded-xl flex items-center justify-center mx-auto mb-4">
        <Mail class="w-6 h-6 text-white" />
      </div>
      <h3 class="font-display font-bold text-2xl text-ikea-text mb-1">{{ t('home.newsletter_title') }}</h3>
      <p class="text-ikea-gray-dark mb-6">{{ t('home.newsletter_subtitle') }}</p>

      <!-- Switches between the form and a success confirmation message -->
      <Transition name="fade-up" mode="out-in">
        <div v-if="submitted" class="flex flex-col items-center gap-3 py-4">
          <CheckCircle class="w-10 h-10 text-ikea-green" />
          <p class="font-display font-semibold text-ikea-green text-lg">{{ t('contact.success') }}</p>
        </div>

        <div v-else class="space-y-4">
          <div class="text-left">
            <label class="block text-sm font-semibold text-ikea-text mb-1">{{ t('contact.name_label') }}</label>
            <input
              v-model="form.name"
              type="text"
              :placeholder="t('contact.name_placeholder')"
              class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-ikea-blue focus:outline-none focus:ring-2 focus:ring-ikea-blue/20 transition bg-white text-ikea-text"
              :class="{ 'border-red-400': errors.name }"
            />
            <p v-if="errors.name" class="text-red-500 text-xs mt-1">{{ t('contact.error_name') }}</p>
          </div>

          <div class="text-left">
            <label class="block text-sm font-semibold text-ikea-text mb-1">{{ t('contact.email_label') }}</label>
            <input
              v-model="form.email"
              type="email"
              :placeholder="t('contact.email_placeholder')"
              class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-ikea-blue focus:outline-none focus:ring-2 focus:ring-ikea-blue/20 transition bg-white text-ikea-text"
              :class="{ 'border-red-400': errors.email }"
            />
            <p v-if="errors.email" class="text-red-500 text-xs mt-1">{{ t('contact.error_email') }}</p>
          </div>

          <!-- Topic toggle buttons -->
          <div class="text-left">
            <label class="block text-sm font-semibold text-ikea-text mb-2">{{ t('contact.topics_label') }}</label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="topic in topics"
                :key="topic.key"
                type="button"
                @click="toggleTopic(topic.key)"
                class="px-3 py-1.5 rounded-lg text-sm font-medium border transition-all"
                :class="form.topics.includes(topic.key)
                  ? 'bg-ikea-blue text-white border-ikea-blue'
                  : 'bg-white text-ikea-gray-dark border-gray-200 hover:border-ikea-blue'"
              >
                {{ topic.label }}
              </button>
            </div>
          </div>

          <button
            type="button"
            @click="submit"
            class="btn-primary w-full justify-center"
          >
            <Send class="w-4 h-4" />
            {{ t('contact.submit') }}
          </button>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Mail, Send, CheckCircle } from 'lucide-vue-next'

const { t, locale } = useI18n()

// Form model: name, email, and selected topic keys
const form = ref({ name: '', email: '', topics: [] })

// Validation error flags
const errors = ref({ name: false, email: false })

// Controls visibility of the success state after submission
const submitted = ref(false)

// Available interest topics derived from i18n keys
const topics = computed(() => [
  { key: 'climate', label: t('contact.topics.climate') },
  { key: 'carbon', label: t('contact.topics.carbon') },
  { key: 'esg', label: t('contact.topics.esg') },
  { key: 'circular', label: t('contact.topics.circular') },
])

// Adds or removes a topic key from the selected list
function toggleTopic(key) {
  const idx = form.value.topics.indexOf(key)
  if (idx >= 0) form.value.topics.splice(idx, 1)
  else form.value.topics.push(key)
}

// Validates fields and sets submitted flag if valid
function submit() {
  errors.value.name = !form.value.name.trim()
  errors.value.email = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)
  if (!errors.value.name && !errors.value.email) {
    submitted.value = true
  }
}
</script>