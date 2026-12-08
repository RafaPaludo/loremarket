import { fetchOpen5eItems, type Open5eItemSource } from '../../../integrations/open5e/items/fetch-items'
import type { Open5eItemList } from '../../../integrations/open5e/items/schema'
import { MAGIC_ITEMS_CATEGORY_KEY } from '../categories/constants'
import { toItemCatalogSearchResponseDto } from './dto'
import { ItemCatalogSearchSchema, type ItemCatalogSearchQuery } from './schema'

export async function searchItemCatalog(query: ItemCatalogSearchQuery) {
  const selectedCategories = query.categories ?? []
  const isOnlyMagicItemsCategory = selectedCategories.length === 1
    && selectedCategories.every(category => category === MAGIC_ITEMS_CATEGORY_KEY)
  const upstreamCategories = selectedCategories.filter(category => category !== MAGIC_ITEMS_CATEGORY_KEY)
  const sources: Open5eItemSource[] = isOnlyMagicItemsCategory
    ? ['magical']
    : ['standard', 'magical']

  const responses = await Promise.all(sources.map(source => fetchOpen5eItems({
    source,
    page: query.page,
    limit: query.limit,
    search: query.search,
    categories: upstreamCategories.length ? upstreamCategories : undefined
  })))

  const response: Open5eItemList = responses.length === 1
    ? responses[0]!
    : {
        count: responses.reduce((count, result) => count + result.count, 0),
        next: responses.find(result => result.next !== null)?.next ?? null,
        previous: responses.find(result => result.previous !== null)?.previous ?? null,
        results: responses.flatMap(result => result.results)
      }

  return ItemCatalogSearchSchema.response.list.parse(
    toItemCatalogSearchResponseDto(response, { page: query.page, limit: query.limit })
  )
}
