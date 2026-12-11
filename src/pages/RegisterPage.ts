import { Locator, Page } from '@playwright/test'

export class RegisterPage {
  readonly page: Page
  readonly firstNameInput: Locator
  readonly lastNameInput: Locator
  readonly emailInput: Locator
  readonly passwordInput: Locator
  readonly subscribeToggle: Locator
  readonly privacyPolicyToggle: Locator
  readonly continueButton: Locator
  readonly successMessage: Locator

  constructor(page: Page) {
    this.page = page
    this.firstNameInput = page.getByPlaceholder('First Name')
    this.lastNameInput = page.getByPlaceholder('Last Name')
    this.emailInput = page.getByPlaceholder('E-Mail')
    this.passwordInput = page.getByPlaceholder('Password')
    this.subscribeToggle = page.locator('#input-newsletter')
    this.privacyPolicyToggle = page.locator('input[name="agree"]')
    this.continueButton = page.getByRole('button', { name: 'Continue' })
    this.successMessage = page.getByRole('heading', {
      name: 'Your Account Has Been Created!',
    })
  }

  async navigateToRegisterPage() {
    await this.page.goto('index.php?route=account/register')
  }

  async enterFirstName(firstName: string) {
    await this.firstNameInput.fill(firstName)
  }
  async enterLastName(lastName: string) {
    await this.lastNameInput.fill(lastName)
  }
  async enterEmail(email: string) {
    await this.emailInput.fill(email)
  }
  async enterPassword(password: string) {
    await this.passwordInput.fill(password)
  }
  async toggleSubscribe() {
    await this.subscribeToggle.check()
  }
  async acceptPrivacyPolicy() {
    await this.privacyPolicyToggle.check()
  }
  async clickContinue() {
    await this.continueButton.click()
  }


  async registerUser(userDetails: {
    firstName: string
    lastName: string
    email: string
    password: string
  }) {
    await this.enterFirstName(userDetails.firstName)
    await this.enterLastName(userDetails.lastName)
    await this.enterEmail(userDetails.email)
    await this.enterPassword(userDetails.password)
    await this.toggleSubscribe()
    await this.acceptPrivacyPolicy()
    await this.clickContinue()
  }
}
