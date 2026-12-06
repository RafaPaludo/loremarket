import { z } from 'zod'

export const Open5eItemCategoriesSchema = z.object({
  results: z.array(z.object({
    key: z.string(),
    name: z.string()
  }))
})

export type Open5eItemCategory = z.infer<typeof Open5eItemCategoriesSchema>['results'][number]
