import { expect, test } from '../../src/fixtures/register-fixture'
import { validUserData } from '../../src/test-data/user-data'

test.describe('Opencart Registration Tests', () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.navigateToRegisterPage()
  })

  test('TC-RF-003: Verify that a user can register successfully with valid details', async ({
    registerPage,
  }) => {
    await registerPage.registerUser(validUserData)
    await expect(registerPage.successMessage).toBeVisible()
  })
})
