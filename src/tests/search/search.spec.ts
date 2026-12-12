import { expect, test } from '../../fixtures/base-fixture'
import { searchData } from '../../test-data/search-data'

test.describe('Search Functionality', () => {
  for (const data of searchData) {
    test.only(`should ${data.shouldFindResults ? 'find' : 'not find'} results for "${data.keyword}"`, async ({
      searchPage,
    }) => {
      await searchPage.navigateToSearchPage()
      await searchPage.performSearch(data.keyword)
      // Add assertions to verify the search results

      if (data.shouldFindResults) {
        await expect(searchPage.productResults.first()).toBeVisible()
        for (const product of data.expectedResults) {
          expect(await searchPage.getProductByName(product)).toBeVisible()
        }
      } else {
        await expect(searchPage.noResultsMessage).toBeVisible()
        await expect(searchPage.productResults).toHaveCount(0)
      }
    })
  }
})
