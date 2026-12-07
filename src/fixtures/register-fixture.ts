import { test as base } from '@playwright/test'
import { RegisterPage } from '../pages/RegisterPage'

type registerFixture = {
  registerPage: RegisterPage
}

export const test = base.extend<registerFixture>({
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page)

    use(registerPage)
  },
})


export {expect} from '@playwright/test'
