import { ItemCatalogSearchSchema } from './schema'
import { searchItemCatalog } from './service'

export async function searchItemCatalogController(query: unknown) {
  const parsedQuery = ItemCatalogSearchSchema.query.safeParse(query)

  if (!parsedQuery.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Parâmetros de busca inválidos',
      data: parsedQuery.error.flatten().fieldErrors
    })
  }

  try {
    return await searchItemCatalog(parsedQuery.data)
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Não foi possível consultar o catálogo Open5e'
    })
  }
}
