import { fetchOpen5eItems, type Open5eItemSource } from '../../../integrations/open5e/items/fetch-items'
import { MAGIC_ITEMS_CATEGORY_KEY } from '../categories/constants'
import { toItemCatalogSearchResponseDto } from './dto'
import { ItemCatalogSearchSchema, type ItemCatalogSearchQuery } from './schema'

const UPSTREAM_PAGE_CONCURRENCY = 5

/**
 * Carrega todas as páginas que correspondem aos filtros de uma fonte.
 *
 * A lista completa é necessária porque o catálogo combina fontes e só pode
 * calcular uma ordenação, uma contagem e páginas globais corretas depois de
 * conhecer todos os resultados. O `limit` da consulta determina o tamanho de
 * cada página externa; as páginas restantes são buscadas em lotes limitados
 * para evitar disparar todas as requisições simultaneamente.
 */
async function fetchAllItemsFromSource(options: {
  source: Open5eItemSource
  limit: number
  search?: string
  categories?: string[]
  rarities?: string[]
}) {
  const firstPage = await fetchOpen5eItems({
    ...options,
    page: 1
  })
  const pageCount = Math.ceil(firstPage.count / options.limit)
  const remainingPages = []

  for (let firstPageNumber = 2; firstPageNumber <= pageCount; firstPageNumber += UPSTREAM_PAGE_CONCURRENCY) {
    const pageNumbers = Array.from(
      { length: Math.min(UPSTREAM_PAGE_CONCURRENCY, pageCount - firstPageNumber + 1) },
      (_, index) => firstPageNumber + index
    )
    const pageBatch = await Promise.all(pageNumbers.map(page => fetchOpen5eItems({
      ...options,
      page
    })))
    remainingPages.push(...pageBatch)
  }

  return [firstPage, ...remainingPages].flatMap(page => page.results)
}

/**
 * Ordena itens por nome, depois por raridade e finalmente por chave.
 *
 * Nomes são comparados sem diferenciar maiúsculas de minúsculas. Para nomes
 * iguais, usa o rank da Open5e em ordem crescente; raridade nula vem primeiro.
 * A chave do item desempata resultados com o mesmo nome e raridade, mantendo
 * uma ordem estável entre páginas e fontes.
 */
function compareItems(
  first: Awaited<ReturnType<typeof fetchOpen5eItems>>['results'][number],
  second: Awaited<ReturnType<typeof fetchOpen5eItems>>['results'][number]
) {
  const nameOrder = first.name.localeCompare(second.name, 'en', { sensitivity: 'base' })
  if (nameOrder !== 0) return nameOrder

  const firstRarityRank = first.rarity?.rank ?? 0
  const secondRarityRank = second.rarity?.rank ?? 0

  return firstRarityRank - secondRarityRank || first.key.localeCompare(second.key, 'en')
}

/**
 * Busca o catálogo, combina as fontes selecionadas e monta uma página ordenada.
 *
 * A Open5e mantém itens comuns e mágicos em endpoints separados. A seleção de
 * `source` traduz essa diferença do provedor para a regra do catálogo: a
 * categoria virtual de itens mágicos consulta apenas a fonte `magical`; buscas
 * gerais ou com categorias externas consultam `standard` e `magical`. Os
 * resultados são reunidos antes da ordenação e paginação para manter uma lista
 * global consistente, sem expor essa divisão ao frontend.
 *
 * @param query Consulta já validada com os filtros e parâmetros de paginação.
 * @returns Resposta do catálogo validada no contrato público da API.
 */
export async function searchItemCatalog(query: ItemCatalogSearchQuery) {
  const selectedCategories = query.categories ?? []
  const selectedRarities = query['rarity__in'] ?? []
  const isOnlyMagicItemsCategory = selectedCategories.length > 0
    && selectedCategories.every(category => category === MAGIC_ITEMS_CATEGORY_KEY)
  const includesMagicItemsCategory = selectedCategories.includes(MAGIC_ITEMS_CATEGORY_KEY)
  const upstreamCategories = selectedCategories.filter(category => category !== MAGIC_ITEMS_CATEGORY_KEY)
  const sources: Array<{ source: Open5eItemSource, categories?: string[] }> = selectedRarities.length
    ? [
        {
          source: 'magical',
          categories: includesMagicItemsCategory || upstreamCategories.length === 0
            ? undefined
            : upstreamCategories
        }
      ]
    : isOnlyMagicItemsCategory
      ? [{ source: 'magical' }]
      : [
          {
            source: 'standard',
            categories: upstreamCategories.length ? upstreamCategories : undefined
          },
          {
            source: 'magical',
            categories: includesMagicItemsCategory || upstreamCategories.length === 0
              ? undefined
              : upstreamCategories
          }
        ]

  const sourceItems = await Promise.all(sources.map(({ source, categories }) => fetchAllItemsFromSource({
    source,
    limit: query.limit,
    search: query.search,
    categories,
    rarities: selectedRarities.length ? selectedRarities : undefined
  })))
  const sortedItems = sourceItems.flat().sort(compareItems)
  const offset = (query.page - 1) * query.limit
  const pageItems = sortedItems.slice(offset, offset + query.limit)
  const hasNextPage = offset + pageItems.length < sortedItems.length

  return ItemCatalogSearchSchema.response.list.parse(
    toItemCatalogSearchResponseDto(pageItems, {
      count: sortedItems.length,
      page: query.page,
      limit: query.limit,
      hasNextPage
    })
  )
}
