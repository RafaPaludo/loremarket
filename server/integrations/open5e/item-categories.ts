import { Open5eItemCategoriesSchema } from './item-categories.schema'

export async function fetchOpen5eItemCategories() {
  const config = useRuntimeConfig()
  const response: unknown = await $fetch(`${config.open5eApiBaseUrl}/itemcategories/`, {
    query: { limit: 100, ordering: 'name' }
  })
  // Categoria virtual de itens mágicos.
  const MAGIC_ITENS_VIRTUAL_CATEGORY = {
    key: 'magic-itens-virtual-category',
    name: 'Magic Itens'
  }

  const parsedResults = Open5eItemCategoriesSchema.parse(response).results

  return [...parsedResults, MAGIC_ITENS_VIRTUAL_CATEGORY].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
  )
}
