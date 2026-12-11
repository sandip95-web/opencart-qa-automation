import { test as base } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { RegisterPage } from '../pages/RegisterPage'

type registerFixture = {
  registerPage: RegisterPage
  loginPage: LoginPage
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
})

export { expect } from '@playwright/test'
