import { fetchOpen5eItemCategories } from '../../integrations/open5e/item-categories'

export async function listItemCategoriesController() {
  try {
    return await fetchOpen5eItemCategories()
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Não foi possível consultar as categorias do catálogo Open5e'
    })
  }
}
