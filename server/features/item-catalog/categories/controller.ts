import { listItemCategories } from './service'

export async function listItemCategoriesController() {
  try {
    return await listItemCategories()
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Não foi possível consultar as categorias do catálogo Open5e'
    })
  }
}
