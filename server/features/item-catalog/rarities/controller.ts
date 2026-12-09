import { listItemRarities } from './service'

export async function listItemRaritiesController() {
  try {
    return await listItemRarities()
  } catch {
    throw createError({
      statusCode: 502,
      statusMessage: 'Não foi possível consultar as raridades do catálogo Open5e'
    })
  }
}
