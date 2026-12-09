import { z } from 'zod'

export const Open5eItemRaritiesSchema = z.object({
  results: z.array(z.object({
    name: z.string(),
    key: z.string(),
    rank: z.number().int().min(1).max(6)
  }))
})

export type Open5eItemRarity = z.infer<typeof Open5eItemRaritiesSchema>['results'][number]
