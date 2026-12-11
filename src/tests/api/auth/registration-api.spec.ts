import test, { expect } from '@playwright/test'
import { validUserData } from '../../../test-data/register-data'


test.describe('Register API', () => {
  test('should register a user successfully with valid details', async ({
    request,
  }) => {
    const response = await request.post('index.php?route=account/register.register&language=en-gb', {
      form: validUserData,
    })
    expect(response.status()).toBe(200)
  })
})
