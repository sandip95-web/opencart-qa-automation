import { expect, test } from '../../../fixtures/base-fixture'
import { validLoginUserData } from '../../../test-data/login-data'

test.describe('Login API', () => {
  test('should login a user successfully with valid credentials', async ({
    request,
  }) => {
    const response = await request.post(
      'index.php?route=account/login.login&language=en-gb',
      {
        form: validLoginUserData,
      },
    )
    expect(response.status()).toBe(200)
  })
})
