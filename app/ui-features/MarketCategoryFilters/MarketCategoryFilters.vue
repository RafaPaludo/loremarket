<template>
  <div
    class="mx-auto w-full max-w-6xl px-4 pb-2"
    aria-label="Filtrar por categoria"
  >
    <p class="mb-2 text-sm font-medium text-highlighted">
      Categories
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
        v-for="category in categories ?? []"
        :key="category.key"
        :color="modelValue.includes(category.key) ? 'primary' : 'neutral'"
        :variant="modelValue.includes(category.key) ? 'solid' : 'soft'"
        size="sm"
        :aria-pressed="modelValue.includes(category.key)"
        @click="toggleCategory(category.key)"
      >
        {{ category.name }}
      </UButton>
    </div>
    <p
      v-if="error"
      class="text-sm text-muted"
      role="status"
    >
      Não foi possível carregar as categorias.
    </p>
  </div>
</template>

<script setup lang="ts">
import type { MarketItemCategory } from '~~/shared/types/market-item'

const props = defineProps<{
  modelValue: string[]
}>()

const emit = defineEmits<{
  'update:modelValue': [categories: string[]]
}>()

function toggleCategory(category: string) {
  const selected = new Set(props.modelValue)
  if (selected.has(category)) {
    selected.delete(category)
  } else {
    selected.add(category)
  }
  emit('update:modelValue', [...selected])
}

const { data: categories, error } = await useFetch<MarketItemCategory[]>('/api/catalog/categories')
</script>
