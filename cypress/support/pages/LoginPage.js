/**
 * Page Object Model for Login Page
 * URL: https://the-internet.herokuapp.com/login
 */

class LoginPage {
  // Selectors
  get usernameInput() {
    return cy.get('#username')
  }

  get passwordInput() {
    return cy.get('#password')
  }

  get loginButton() {
    return cy.get('button[type="submit"]')
  }

  get flashMessage() {
    return cy.get('#flash')
  }

  get logoutButton() {
    return cy.get('a[href="/logout"]')
  }

  // Actions
  visit() {
    cy.visit('/login')
  }

  fillUsername(username) {
    this.usernameInput.clear().type(username)
  }

  fillPassword(password) {
    this.passwordInput.clear().type(password)
  }

  clickLogin() {
    this.loginButton.click()
  }

  login(username, password) {
    this.visit()
    this.fillUsername(username)
    this.fillPassword(password)
    this.clickLogin()
  }

  // Assertions
  verifySuccessMessage() {
    this.flashMessage
      .should('be.visible')
      .and('contain', 'You logged into a secure area!')
  }

  verifyErrorMessage(expectedMessage) {
    this.flashMessage
      .should('be.visible')
      .and('contain', expectedMessage)
  }

  verifyOnSecureArea() {
    cy.url().should('include', '/secure')
    this.logoutButton.should('be.visible')
  }
}

export default LoginPage
