import type { MarketItemRarity } from '~~/shared/types/market-item'
import { fetchOpen5eItemRarities } from '../../../integrations/open5e/rarities/fetch-rarities'

export async function listItemRarities(): Promise<MarketItemRarity[]> {
  return fetchOpen5eItemRarities()
}
