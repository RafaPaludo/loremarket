import { Open5eItemCategoriesSchema } from './schema'

export async function fetchOpen5eItemCategories() {
  const config = useRuntimeConfig()
  const response: unknown = await $fetch(`${config.open5eApiBaseUrl}/itemcategories/`, {
    query: { limit: 100, ordering: 'name' }
  })
  return Open5eItemCategoriesSchema.parse(response).results
}
