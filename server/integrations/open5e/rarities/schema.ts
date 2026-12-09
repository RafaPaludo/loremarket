import { z } from 'zod'
import {
  OPEN5E_ITEM_RARITY_RANK_MAX,
  OPEN5E_ITEM_RARITY_RANK_MIN
} from '../constants'

export const Open5eItemRaritiesSchema = z.object({
  results: z.array(z.object({
    name: z.string(),
    key: z.string(),
    rank: z.number().int()
      .min(OPEN5E_ITEM_RARITY_RANK_MIN)
      .max(OPEN5E_ITEM_RARITY_RANK_MAX)
  }))
})

export type Open5eItemRarity = z.infer<typeof Open5eItemRaritiesSchema>['results'][number]
