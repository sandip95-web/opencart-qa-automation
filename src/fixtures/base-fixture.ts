import { test as base } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'
import { SearchPage } from '../pages/SearchPage'

type registerFixture = {
  registerPage: RegisterPage
  loginPage: LoginPage
  searchPage: SearchPage
}

export const test = base.extend<registerFixture>({
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page)

    use(registerPage)
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page)
    use(loginPage)
  },
  searchPage: async ({ page }, use) => {
    const searchPage = new SearchPage(page)
    use(searchPage)
  },
})

export { expect } from '@playwright/test'
