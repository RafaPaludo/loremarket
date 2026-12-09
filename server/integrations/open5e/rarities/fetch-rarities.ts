import { Open5eItemRaritiesSchema } from './schema'

export async function fetchOpen5eItemRarities() {
  const config = useRuntimeConfig()
  const response: unknown = await $fetch(`${config.open5eApiBaseUrl}/itemrarities/`, {
    query: { limit: 100, ordering: 'rank' }
  })

  return Open5eItemRaritiesSchema.parse(response).results
}
