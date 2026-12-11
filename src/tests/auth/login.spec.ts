import { expect, test } from '../../fixtures/base-fixture'
import { validLoginUserData } from '../../test-data/login-data'

test.describe('Opencart Login Page Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigateToLoginPage()
    await expect(loginPage.loginButton).toBeEnabled()
  })

  test('TC-LF-001: Verify that a user can login successfully with valid credentials', async ({
    loginPage,
  }) => {
    await loginPage.loginUser(validLoginUserData)
    expect(loginPage.page.title()).toBe('My Account')
    expect(loginPage.page.url()).toContain('index.php?route=account/account')
  })
})
