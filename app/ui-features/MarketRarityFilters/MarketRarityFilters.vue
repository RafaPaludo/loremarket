<template>
  <div
    class="mx-auto w-full max-w-6xl px-4 pb-2"
    aria-label="Filter by rarity"
  >
    <p class="mb-2 text-sm font-medium text-highlighted">
      Rarity
    </p>
    <div class="flex flex-wrap items-center gap-2">
      <UButton
        :color="!modelValue.length ? 'primary' : 'neutral'"
        :variant="!modelValue.length ? 'solid' : 'soft'"
        size="sm"
        :aria-pressed="!modelValue.length"
        @click="emit('update:modelValue', [])"
      >
        Todas
      </UButton>
      <UButton
        v-for="rarity in rarities ?? []"
        :key="rarity.key"
        :color="modelValue.includes(rarity.key) ? 'primary' : 'neutral'"
        :variant="modelValue.includes(rarity.key) ? 'solid' : 'soft'"
        size="sm"
        :aria-pressed="modelValue.includes(rarity.key)"
        @click="toggleRarity(rarity.key)"
      >
        {{ rarity.name }}
      </UButton>
    </div>
    <p
      v-if="error"
      class="text-sm text-muted"
      role="status"
    >
      Rarities could not be loaded.
    </p>
  </div>
</template>

<script setup lang="ts">
import type { MarketItemRarity } from '~~/shared/types/market-item'

const props = defineProps<{
  modelValue: string[]
}>()

const emit = defineEmits<{
  'update:modelValue': [rarities: string[]]
}>()

function toggleRarity(rarity: string) {
  const selected = new Set(props.modelValue)
  if (selected.has(rarity)) {
    selected.delete(rarity)
  } else {
    selected.add(rarity)
  }
  emit('update:modelValue', [...selected])
}

const { data: rarities, error } = await useFetch<MarketItemRarity[]>('/api/catalog/rarities')
</script>
