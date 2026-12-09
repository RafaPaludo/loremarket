import { z } from 'zod'
import {
  ITEM_FILTER_KEY_MAX_LENGTH,
  ITEM_FILTER_KEY_MIN_LENGTH,
  MAX_SELECTED_ITEM_CATEGORIES,
  MAX_SELECTED_ITEM_RARITIES
} from './constants'

// Esse schema de itens é provisório, ainda estou estudando o formato ideal, isso vai depender muito de quais campos queremos mostrar no card no front
const itemSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string().nullable(),
  rarity: z.string().nullable(),
  description: z.string(),
  price: z.number().nullable(),
  priceUnit: z.literal('gp'),
  imageSource: z.string().nullable(),
  imageAlt: z.string(),
  source: z.string().nullable()
})

export const ItemCatalogSearchSchema = {
  query: z.object({
    search: z.string().trim().max(100).optional(),
    categories: z.union([
      z.string().trim().min(ITEM_FILTER_KEY_MIN_LENGTH),
      z.array(z.string().trim().min(ITEM_FILTER_KEY_MIN_LENGTH))
    ]).transform(value => Array.isArray(value) ? value : value.split(','))
      .pipe(z.array(z.string().trim().min(ITEM_FILTER_KEY_MIN_LENGTH).max(ITEM_FILTER_KEY_MAX_LENGTH))
        .max(MAX_SELECTED_ITEM_CATEGORIES))
      .optional(),
    rarity__in: z.union([
      z.string().trim().min(ITEM_FILTER_KEY_MIN_LENGTH),
      z.array(z.string().trim().min(ITEM_FILTER_KEY_MIN_LENGTH))
    ]).transform(value => Array.isArray(value) ? value : value.split(','))
      .pipe(z.array(z.string().trim().min(ITEM_FILTER_KEY_MIN_LENGTH).max(ITEM_FILTER_KEY_MAX_LENGTH))
        .max(MAX_SELECTED_ITEM_RARITIES))
      .optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(20)
  }),
  response: {
    item: itemSchema,
    list: z.object({
      count: z.number().int().nonnegative(),
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      hasNextPage: z.boolean(),
      items: z.array(itemSchema)
    })
  }
}

export type ItemCatalogSearchQuery = z.output<typeof ItemCatalogSearchSchema.query>
export type Item = z.infer<typeof ItemCatalogSearchSchema.response.item>
export type ItemCatalogSearchResponse = z.infer<typeof ItemCatalogSearchSchema.response.list>
