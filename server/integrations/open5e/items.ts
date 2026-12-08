import { Open5eItemListSchema, type Open5eItemList } from './items.schema'

export async function fetchOpen5eItems(options: {
  page: number
  limit: number
  search?: string
  categories?: string[]
}): Promise<Open5eItemList> {
  const config = useRuntimeConfig()
  const response: unknown = await $fetch(`${config.open5eApiBaseUrl}/items/`, {
    query: {
      page: options.page,
      limit: options.limit,
      ordering: 'name',
      // busca correspondência da busca na OpenApi5e
      name__icontains: options.search,
      category__in: options.categories?.join(',')
    }
  })

  return Open5eItemListSchema.parse(response)
}
