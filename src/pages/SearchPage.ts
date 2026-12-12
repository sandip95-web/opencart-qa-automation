import { Locator, Page } from '@playwright/test'

export class SearchPage {
  readonly page: Page
  readonly searchInput: Locator
  readonly productResults: Locator
  readonly noResultsMessage: Locator
  readonly searchButton: Locator

  constructor(page: Page) {
    this.page = page
    this.searchInput = page.getByPlaceholder('Search')
    this.productResults = page.locator('.product-thumb')
    this.noResultsMessage = page.getByText(
      'There is no product that matches the search criteria.',
      { exact: true },
    )
    this.searchButton = page.locator("button[class='btn btn-light btn-lg']")
  }

  async navigateToSearchPage(): Promise<void> {
    await this.page.goto('index.php?route=product/search')
  }

  async enterSearchTerm(searchTerm: string): Promise<void> {
    await this.searchInput.fill(searchTerm)
  }

  async performSearch(searchTerm: string): Promise<void> {
    await this.enterSearchTerm(searchTerm)
    await this.searchButton.click()
  }
  async getProductByName(productName: string): Promise<Locator> {
    return this.page
      .locator(`.description>h4>a`)
      .getByText(productName, { exact: true })
  }
}
