/**
 * Debugging Demonstration Tests
 * Test Case: TC-01 
 * 
 * This file intentionally contains errors to demonstrate debugging techniques:
 * - cy.pause() - Pauses test execution for manual inspection
 * - cy.debug() - Logs debug information to console
 * - Browser DevTools - For DOM inspection and network analysis
 */

describe('Debugging Demonstration - Intentional Errors', () => {
  
  context('TC-D001: Selector Mismatch Error', () => {
    it('BROKEN: Login with incorrect selector (to demonstrate debugging)', () => {
      cy.visit('/login')
      
      // INTENTIONAL ERROR: Using wrong selector
      // This will fail and we'll debug it
      
      // Uncomment cy.pause() to pause execution and inspect
      cy.pause()
      
      // INCORRECT SELECTOR - This element doesn't exist
      cy.get('[data-test="wrong-username-selector"]', { timeout: 5000 })
        .should('be.visible')
        .type('tomsmith')
      
      /**
       * DEBUGGING PROCESS DOCUMENTED:
       * 
       * 1. Test fails with: "Timed out retrying: Expected to find element..."
       * 2. Use cy.pause() to inspect the page
       * 3. Open Browser DevTools (F12)
       * 4. Inspect the actual username input element
       * 5. Find the correct selector: #username
       * 6. Fix: Change selector to #username
       * 
       * LESSON: Always verify selectors in DevTools before writing tests
       */
    })

    it('FIXED: Login with correct selector', () => {
      cy.visit('/login')
      
      // CORRECT SELECTOR
      cy.get('#username')
        .should('be.visible')
        .type('tomsmith')
      
      cy.get('#password').type('SuperSecretPassword!')
      
      // Use cy.debug() to log element information
      cy.get('button[type="submit"]').debug().click()
      
      cy.get('#flash').should('contain', 'You logged into a secure area!')
      
      cy.log('✓ Selector issue resolved!')
    })
  })
})

