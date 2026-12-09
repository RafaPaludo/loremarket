import { searchItemCatalogController } from '../../features/item-catalog/search/controller'

export default defineEventHandler((event) => {
  return searchItemCatalogController(getQuery(event))
})
