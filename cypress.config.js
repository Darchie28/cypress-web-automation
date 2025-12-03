const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://the-internet.herokuapp.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    watchForFileChanges: false,
    chromeWebSecurity: false,
    
    // Reporter configuration
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: true,
      json: true,
      charts: true,
      reportPageTitle: 'Cypress Test Report',
      embeddedScreenshots: true,
      inlineAssets: true,
    },

    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      
      // Performance testing
      on('task', {
        log(message) {
          console.log(message)
          return null
        },
        table(message) {
          console.table(message)
          return null
        }
      });

      return config;
    },

    env: {
      // Test data
      validUsername: 'tomsmith',
      validPassword: 'SuperSecretPassword!',
      invalidUsername: 'invaliduser',
      invalidPassword: 'wrongpassword',
      
      // Performance thresholds
      maxPageLoadTime: 3000,
      maxApiResponseTime: 1000,
      
      // Accessibility
      accessibilityStandard: 'wcag21a'
    },

    // Test retries
    retries: {
      runMode: 2,
      openMode: 0
    },

    // Test file patterns
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    excludeSpecPattern: ['*.hot-update.js']
  }
})
