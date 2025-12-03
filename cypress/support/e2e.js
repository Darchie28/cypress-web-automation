// ***********************************************************
// This file is processed and loaded automatically before test files
// ***********************************************************

// Import commands.js
import './commands'
import './tab-command'

// Import cypress-mochawesome-reporter
import 'cypress-mochawesome-reporter/register'

// Hide fetch/XHR requests from command log to reduce noise
const app = window.top;

if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML =
    '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');

  app.document.head.appendChild(style);
}

// Global before hook
before(() => {
  cy.log('🚀 Starting Test Suite')
})

// Global after hook
after(() => {
  cy.log('✅ Test Suite Completed')
})

// Before each test
beforeEach(() => {
  // Clear cookies and local storage
  cy.clearCookies()
  cy.clearLocalStorage()
})

// After each test
afterEach(function() {
  // Take screenshot on failure
  if (this.currentTest.state === 'failed') {
    cy.screenshotWithTimestamp(this.currentTest.title)
  }
})
