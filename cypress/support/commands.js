// ***********************************************************
// Custom commands for reusable test logic
// ***********************************************************

import 'cypress-axe'

/**
 * Custom command to login with credentials
 * @param {string} username - Username for login
 * @param {string} password - Password for login
 */
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/login')
  cy.get('[data-test="username"], #username').clear().type(username)
  cy.get('[data-test="password"], #password').clear().type(password)
  cy.get('[data-test="login-button"], button[type="submit"]').click()
})

/**
 * Custom command to logout
 */
Cypress.Commands.add('logout', () => {
  cy.get('[data-test="logout-button"], a[href="/logout"]').click()
})

/**
 * Custom command to check accessibility
 * @param {string} context - Specific element to check (optional)
 */
Cypress.Commands.add('checkA11y', (context = null, options = {}) => {
  cy.injectAxe()
  cy.checkA11y(context, {
    includedImpacts: ['critical', 'serious'],
    ...options
  })
})

/**
 * Custom command to measure page load performance
 * @param {string} url - URL to measure
 * @param {number} threshold - Maximum acceptable load time in ms
 */
Cypress.Commands.add('measurePageLoad', (url, threshold = 3000) => {
  const startTime = Date.now()
  
  cy.visit(url).then(() => {
    const loadTime = Date.now() - startTime
    cy.log(`Page load time: ${loadTime}ms`)
    
    expect(loadTime).to.be.lessThan(threshold, 
      `Page load time ${loadTime}ms exceeded threshold ${threshold}ms`)
    
    // Log to console
    cy.task('log', `✓ ${url} loaded in ${loadTime}ms`)
  })
})

/**
 * Custom command to wait for element and perform action
 * @param {string} selector - Element selector
 * @param {number} timeout - Maximum wait time
 */
Cypress.Commands.add('waitAndClick', (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should('be.visible').click()
})

/**
 * Custom command to verify element text contains value
 * @param {string} selector - Element selector
 * @param {string} text - Expected text
 */
Cypress.Commands.add('shouldContainText', (selector, text) => {
  cy.get(selector).should('be.visible').and('contain.text', text)
})

/**
 * Custom command to handle dynamic loading
 * @param {string} selector - Element selector to wait for
 */
Cypress.Commands.add('waitForDynamicLoad', (selector) => {
  cy.get(selector).should('be.visible').and('not.have.attr', 'disabled')
})

/**
 * Custom command to verify API response
 * @param {string} url - API endpoint
 * @param {number} expectedStatus - Expected HTTP status code
 */
Cypress.Commands.add('verifyApiResponse', (url, expectedStatus = 200) => {
  cy.request({
    url: url,
    failOnStatusCode: false
  }).then((response) => {
    expect(response.status).to.eq(expectedStatus)
    cy.log(`API ${url} returned status ${response.status}`)
  })
})

/**
 * Custom command to take a screenshot with timestamp
 * @param {string} name - Screenshot name
 */
Cypress.Commands.add('screenshotWithTimestamp', (name) => {
  const timestamp = new Date().getTime()
  cy.screenshot(`${name}-${timestamp}`)
})

/**
 * Custom command to verify download
 * @param {string} fileName - Expected file name
 */
Cypress.Commands.add('verifyDownload', (fileName) => {
  const downloadsFolder = Cypress.config('downloadsFolder')
  cy.readFile(`${downloadsFolder}/${fileName}`).should('exist')
})

/**
 * Custom command to clear downloads folder
 */
Cypress.Commands.add('clearDownloads', () => {
  cy.task('clearDownloads', null, { log: false })
})

/**
 * Custom command for slow typing (to simulate real user)
 * @param {string} selector - Element selector
 * @param {string} text - Text to type
 * @param {number} delay - Delay between keystrokes in ms
 */
Cypress.Commands.add('slowType', (selector, text, delay = 100) => {
  cy.get(selector).clear()
  for (let i = 0; i < text.length; i++) {
    cy.get(selector).type(text[i])
    cy.wait(delay)
  }
})

/**
 * Custom command to get element by data-test attribute
 * @param {string} value - data-test attribute value
 */
Cypress.Commands.add('getByDataTest', (value) => {
  return cy.get(`[data-test="${value}"]`)
})

/**
 * Custom command to verify network request
 * @param {string} url - URL pattern to intercept
 * @param {string} alias - Alias name for the request
 */
Cypress.Commands.add('interceptAndVerify', (url, alias) => {
  cy.intercept(url).as(alias)
  return cy.get(`@${alias}`)
})

// Global configuration
Cypress.on('uncaught:exception', (err, runnable) => {
  // Return false to prevent Cypress from failing the test on uncaught exceptions
  // This is useful for third-party scripts
  if (err.message.includes('ResizeObserver')) {
    return false
  }
  return true
})
