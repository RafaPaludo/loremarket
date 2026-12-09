import { Open5eItemListSchema, type Open5eItemList } from './schema'

export type Open5eItemSource = 'standard' | 'magical'

const OPEN5E_ENDPOINT_BY_SOURCE: Record<Open5eItemSource, string> = {
  standard: 'items',
  magical: 'magicitems'
}

export async function fetchOpen5eItems(options: {
  source: Open5eItemSource
  page: number
  limit: number
  search?: string
  categories?: string[]
  rarities?: string[]
}): Promise<Open5eItemList> {
  const config = useRuntimeConfig()
  const endpoint = OPEN5E_ENDPOINT_BY_SOURCE[options.source]
  const response: unknown = await $fetch(`${config.open5eApiBaseUrl}/${endpoint}/`, {
    query: {
      page: options.page,
      limit: options.limit,
      ordering: 'name',
      // busca correspondência da busca na OpenApi5e
      name__icontains: options.search,
      category__in: options.categories?.join(','),
      rarity__in: options.rarities?.join(',')
    }
  })

  return Open5eItemListSchema.parse(response)
}
