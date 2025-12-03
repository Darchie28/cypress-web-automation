/**
 * Functional Tests: JavaScript Alerts
 * Test Suite: TC-F012 to TC-F015
 */

describe('JavaScript Alerts Tests', () => {
  beforeEach(() => {
    cy.visit('/javascript_alerts')
  })

  it('TC-F012: Should handle JavaScript Alert', () => {
    // Stub the alert and verify it was called
    cy.on('window:alert', (text) => {
      expect(text).to.contains('I am a JS Alert')
    })

    // Click the alert button
    cy.contains('button', 'Click for JS Alert').click()

    // Verify result text
    cy.get('#result').should('contain', 'You successfully clicked an alert')
  })

  it('TC-F013: Should handle JavaScript Confirm - Accept', () => {
    // Stub the confirm to return true (OK clicked)
    cy.on('window:confirm', (text) => {
      expect(text).to.contains('I am a JS Confirm')
      return true
    })

    // Click the confirm button
    cy.contains('button', 'Click for JS Confirm').click()

    // Verify result text for OK
    cy.get('#result').should('contain', 'You clicked: Ok')
  })

  it('TC-F014: Should handle JavaScript Confirm - Cancel', () => {
    // Stub the confirm to return false (Cancel clicked)
    cy.on('window:confirm', (text) => {
      expect(text).to.contains('I am a JS Confirm')
      return false
    })

    // Click the confirm button
    cy.contains('button', 'Click for JS Confirm').click()

    // Verify result text for Cancel
    cy.get('#result').should('contain', 'You clicked: Cancel')
  })

  it('TC-F015: Should handle JavaScript Prompt with input', () => {
    const inputText = 'Hello Cypress!'

    // Stub the prompt and provide input
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(inputText)
    })

    // Click the prompt button
    cy.contains('button', 'Click for JS Prompt').click()

    // Verify result contains our input
    cy.get('#result').should('contain', `You entered: ${inputText}`)
  })

  it('Should handle prompt cancellation', () => {
    // Stub the prompt to return null (Cancel clicked)
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(null)
    })

    // Click the prompt button
    cy.contains('button', 'Click for JS Prompt').click()

    // Verify result for cancelled prompt
    cy.get('#result').should('contain', 'You entered: null')
  })

  it('Should handle empty prompt input', () => {
    // Stub the prompt with empty string
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('')
    })

    // Click the prompt button
    cy.contains('button', 'Click for JS Prompt').click()

    // Verify result
    cy.get('#result').should('be.visible')
  })

  it('Should display all three alert buttons', () => {
    cy.contains('button', 'Click for JS Alert').should('be.visible')
    cy.contains('button', 'Click for JS Confirm').should('be.visible')
    cy.contains('button', 'Click for JS Prompt').should('be.visible')
  })

  it('Should handle special characters in prompt', () => {
    const specialText = '<script>alert("test")</script>'

    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(specialText)
    })

    cy.contains('button', 'Click for JS Prompt').click()
    cy.get('#result').should('contain', specialText)
  })
})
