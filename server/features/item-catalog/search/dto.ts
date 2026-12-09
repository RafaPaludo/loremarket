import type { Open5eItemList } from '../../../integrations/open5e/items/schema'
import type { Item, ItemCatalogSearchQuery, ItemCatalogSearchResponse } from './schema'

export function toItemDto(item: Open5eItemList['results'][number]): Item {
  const price = item.cost == null ? null : Number(item.cost)

  return {
    id: item.key,
    name: item.name,
    category: item.category?.name ?? null,
    rarity: item.rarity?.name ?? null,
    description: item.desc ?? '',
    price: price !== null && Number.isFinite(price) ? price : null,
    priceUnit: 'gp',
    imageSource: null,
    imageAlt: `Imagem indisponível para ${item.name}`,
    source: item.document?.display_name ?? item.document?.name ?? null
  }
}

export function toItemCatalogSearchResponseDto(
  items: Open5eItemList['results'],
  query: Pick<ItemCatalogSearchQuery, 'page' | 'limit'> & {
    count: number
    hasNextPage: boolean
  }
): ItemCatalogSearchResponse {
  return {
    count: query.count,
    page: query.page,
    limit: query.limit,
    hasNextPage: query.hasNextPage,
    items: items.map(toItemDto)
  }
}
