<template>
  <div>
    <MerchantHero />
    <USeparator />
    <MarketSearch
      :loading="isSearching"
      @search="searchItems"
    />
    <MarketCategoryFilters v-model="selectedCategories" />
    <MarketRarityFilters v-model="selectedRarities" />
    <MarketItemGrid
      :search="searchQuery"
      :categories="selectedCategories"
      :rarities="selectedRarities"
      :request-id="searchRequestId"
      @update:pending="isSearching = $event"
    />
  </div>
</template>

<script setup lang="ts">
import MerchantHero from '~/ui-features/MerchantHero/MerchantHero.vue'
import MarketItemGrid from '~/ui-features/MarketItemGrid/MarketItemGrid.vue'
import MarketSearch from '~/ui-features/MarketSearch/MarketSearch.vue'
import MarketCategoryFilters from '~/ui-features/MarketCategoryFilters/MarketCategoryFilters.vue'
import MarketRarityFilters from '~/ui-features/MarketRarityFilters/MarketRarityFilters.vue'

const searchQuery = ref('')
const searchRequestId = ref(0)
const isSearching = ref(false)
const selectedCategories = ref<string[]>([])
const selectedRarities = ref<string[]>([])

function searchItems(query: string) {
  searchQuery.value = query
  searchRequestId.value++
}
</script>
