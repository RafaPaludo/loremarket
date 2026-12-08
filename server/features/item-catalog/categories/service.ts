import { fetchOpen5eItemCategories } from '../../../integrations/open5e/categories/fetch-categories'
import { MAGIC_ITEMS_CATEGORY_KEY, MAGIC_ITEMS_CATEGORY_NAME } from './constants'

export async function listItemCategories() {
  const categories = await fetchOpen5eItemCategories()

  return [
    ...categories,
    { key: MAGIC_ITEMS_CATEGORY_KEY, name: MAGIC_ITEMS_CATEGORY_NAME }
  ].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
}
