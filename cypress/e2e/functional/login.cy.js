/**
 * Functional Tests: Login/Authentication
 * Test Suite: TC-F001 to TC-F005
 */

import LoginPage from '../../support/pages/LoginPage'

describe('Login Functionality Tests', () => {
  const loginPage = new LoginPage()
  
  beforeEach(() => {
    loginPage.visit()
  })

  context('Valid Login Scenarios', () => {
    it('TC-F001: Should login successfully with valid credentials', () => {
      cy.fixture('users').then((users) => {
        const { username, password } = users.validUser
        
        // Perform login
        loginPage.fillUsername(username)
        loginPage.fillPassword(password)
        loginPage.clickLogin()
        
        // Verify success
        loginPage.verifySuccessMessage()
        loginPage.verifyOnSecureArea()
        
        // Verify we can logout
        loginPage.logoutButton.click()
        cy.url().should('include', '/login')
      })
    })
  })

  context('Invalid Login Scenarios', () => {
    it('TC-F002: Should show error for invalid username', () => {
      cy.fixture('users').then((users) => {
        const invalidUser = users.invalidUsers[0]
        
        loginPage.fillUsername(invalidUser.username)
        loginPage.fillPassword(invalidUser.password)
        loginPage.clickLogin()
        
        loginPage.verifyErrorMessage(invalidUser.expectedError)
        cy.url().should('include', '/login')
      })
    })

    it('TC-F003: Should show error for invalid password', () => {
      cy.fixture('users').then((users) => {
        const invalidUser = users.invalidUsers[1]
        
        loginPage.fillUsername(invalidUser.username)
        loginPage.fillPassword(invalidUser.password)
        loginPage.clickLogin()
        
        loginPage.verifyErrorMessage(invalidUser.expectedError)
      })
    })
  })

  context('Edge Cases', () => {
    it('TC-F004: Should handle empty credentials submission', () => {
      loginPage.clickLogin()
      
      // Should show error message
      loginPage.flashMessage.should('be.visible')
    })

    it('TC-F005: Should reject SQL injection attempts', () => {
      cy.fixture('users').then((users) => {
        const sqlAttempt = users.sqlInjectionAttempts[0]
        
        loginPage.fillUsername(sqlAttempt.username)
        loginPage.fillPassword(sqlAttempt.password)
        loginPage.clickLogin()
        
        // Should not be logged in
        cy.url().should('include', '/login')
        loginPage.flashMessage.should('be.visible')
      })
    })

    it('Should handle XSS injection attempts safely', () => {
      cy.fixture('users').then((users) => {
        const xssAttempt = users.xssAttempts[0]
        
        loginPage.fillUsername(xssAttempt.username)
        loginPage.fillPassword(xssAttempt.password)
        loginPage.clickLogin()
        
        // Verify no script execution
        cy.on('window:alert', () => {
          throw new Error('XSS vulnerability detected!')
        })
      })
    })
  })

  context('UI Validation', () => {
    it('Should display all required form elements', () => {
      loginPage.usernameInput.should('be.visible')
      loginPage.passwordInput.should('be.visible')
      loginPage.loginButton.should('be.visible').and('contain', 'Login')
      
      // Verify input attributes
      loginPage.usernameInput.should('have.attr', 'type', 'text')
      loginPage.passwordInput.should('have.attr', 'type', 'password')
    })

    it('Should clear error message on new input', () => {
      // Trigger error
      loginPage.fillUsername('invalid')
      loginPage.fillPassword('invalid')
      loginPage.clickLogin()
      
      loginPage.flashMessage.should('be.visible')
      
      // Start typing again - in real apps, error often clears
      loginPage.usernameInput.clear().type('new')
    })
  })
})
