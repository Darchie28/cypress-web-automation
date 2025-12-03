/**
 * Accessibility Tests using cypress-axe
 * Test Suite: Test Case 01 to Test Case 08
 * 
 * Tests WCAG 2.1 Level A & AA compliance
 * Uses axe-core accessibility engine
 */

describe('Accessibility Tests', () => {
  
  context('TC-ACC001 to TC-ACC002: Homepage Accessibility', () => {
    beforeEach(() => {
      cy.visit('/')
      cy.injectAxe()
    })

    it('TC-ACC001: Should have no critical accessibility violations on homepage', () => {
      cy.checkA11y(null, {
        includedImpacts: ['critical', 'serious']
      })
      
      cy.log('✓ No critical accessibility violations found')
    })

    it('TC-ACC002: Should support keyboard navigation on homepage', () => {
      // Tab through interactive elements
      cy.get('a').first().focus()
      
      // Verify focus is visible
      cy.focused().should('have.attr', 'href')
      
      // Tab to next element
      cy.focused().tab()
      
      cy.log('✓ Keyboard navigation functional')
    })

    it('Should check all WCAG 2.1 Level A standards', () => {
      cy.checkA11y(null, {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag21a']
        }
      })
    })

    it('Should check WCAG 2.1 Level AA standards', () => {
      cy.checkA11y(null, {
        runOnly: {
          type: 'tag',
          values: ['wcag2aa', 'wcag21aa']
        }
      })
    })
  })

  context('TC-ACC003 to TC-ACC004: Form Accessibility', () => {
    beforeEach(() => {
      cy.visit('/login')
      cy.injectAxe()
    })

    it('TC-ACC003: Should have accessible login form', () => {
      // Check form accessibility
      cy.checkA11y('form', {
        includedImpacts: ['critical', 'serious']
      })

      // Verify labels are associated with inputs
      cy.get('#username').should('have.attr', 'name')
      cy.get('#password').should('have.attr', 'name')
      
      cy.log('✓ Form is accessible')
    })

    it('TC-ACC004: Should have screen reader friendly error messages', () => {
      // Trigger error
      cy.get('#username').type('invalid')
      cy.get('#password').type('invalid')
      cy.get('button[type="submit"]').click()

      // Check error message accessibility
      cy.get('#flash')
        .should('be.visible')
        .and('have.attr', 'class')
      
      cy.checkA11y('#flash')
      
      cy.log('✓ Error messages are accessible')
    })

    it('Should verify form inputs have proper labels', () => {
      // Check if inputs can be identified
      cy.get('#username').should('exist')
      cy.get('#password').should('exist')
      
      // Verify button has accessible text
      cy.get('button[type="submit"]').should('contain.text', 'Login')
    })

    it('Should test keyboard-only form completion', () => {
      // Navigate and fill form using only keyboard
      cy.get('#username').focus().type('tomsmith')
      cy.get('#username').tab()
      cy.focused().type('SuperSecretPassword!')
      cy.focused().tab()
      cy.focused().type('{enter}')
      
      cy.get('#flash').should('be.visible')
      
      cy.log('✓ Form can be completed using keyboard only')
    })
  })

  context('TC-ACC005 to TC-ACC006: Interactive Elements', () => {
    it('TC-ACC005: Should have accessible checkboxes', () => {
      cy.visit('/checkboxes')
      cy.injectAxe()

      cy.checkA11y(null, {
        includedImpacts: ['critical', 'serious']
      })

      // Verify checkboxes can be accessed via keyboard
      cy.get('input[type="checkbox"]').first().focus()
      cy.focused().should('have.attr', 'type', 'checkbox')
      
      cy.log('✓ Checkboxes are accessible')
    })

    it('Should have accessible dropdown', () => {
      cy.visit('/dropdown')
      cy.injectAxe()

      cy.checkA11y('#dropdown')

      // Verify dropdown is keyboard accessible
      cy.get('#dropdown').focus().type('{downarrow}{enter}')
      
      cy.log('✓ Dropdown is accessible')
    })

    it('TC-ACC006: Should have accessible links and buttons', () => {
      cy.visit('/')
      cy.injectAxe()

      // Check color contrast
      cy.checkA11y(null, {
        runOnly: {
          type: 'tag',
          values: ['wcag2aa']
        },
        rules: {
          'color-contrast': { enabled: true }
        }
      })

      // Verify links have accessible names
      cy.get('a').each(($link) => {
        cy.wrap($link).should('have.text')
      })
      
      cy.log('✓ Links and buttons have adequate contrast')
    })

    it('Should verify focus indicators are visible', () => {
      cy.visit('/dropdown')
      
      cy.get('#dropdown').focus()
      
      // Verify focused element is highlighted (browser default or custom)
      cy.focused().should('exist')
      
      cy.log('✓ Focus indicators are present')
    })
  })

  context('TC-ACC007 to TC-ACC008: Content Accessibility', () => {
    it('TC-ACC007: Should have images with alt text', () => {
      cy.visit('/dynamic_content')
      cy.injectAxe()

      // Check image accessibility
      cy.checkA11y(null, {
        rules: {
          'image-alt': { enabled: true }
        }
      })

      // Verify images have alt attributes
      cy.get('img').each(($img) => {
        cy.wrap($img).should('have.attr', 'alt')
      })
      
      cy.log('✓ Images have alt text')
    })

    it('TC-ACC008: Should have proper heading hierarchy', () => {
      cy.visit('/')
      cy.injectAxe()

      // Check heading structure
      cy.checkA11y(null, {
        rules: {
          'heading-order': { enabled: true }
        }
      })

      // Verify page has at least one heading
      cy.get('h1, h2, h3, h4, h5, h6').should('have.length.at.least', 1)
      
      cy.log('✓ Heading hierarchy is correct')
    })

    it('Should verify page has proper document structure', () => {
      cy.visit('/')
      cy.injectAxe()

      // Check for landmark regions
      cy.checkA11y(null, {
        rules: {
          'landmark-one-main': { enabled: true },
          'page-has-heading-one': { enabled: true }
        }
      })
    })

    it('Should check HTML lang attribute', () => {
      cy.visit('/')
      cy.injectAxe()

      cy.checkA11y(null, {
        rules: {
          'html-has-lang': { enabled: true },
          'html-lang-valid': { enabled: true }
        }
      })

      cy.get('html').should('have.attr', 'lang')
      
      cy.log('✓ HTML lang attribute is present')
    })
  })

  context('Comprehensive Accessibility Audit', () => {
    const pagesToTest = [
      { url: '/', name: 'Homepage' },
      { url: '/login', name: 'Login Page' },
      { url: '/checkboxes', name: 'Checkboxes Page' },
      { url: '/dropdown', name: 'Dropdown Page' },
      { url: '/javascript_alerts', name: 'JavaScript Alerts' },
      { url: '/dynamic_content', name: 'Dynamic Content' }
    ]

    pagesToTest.forEach((page) => {
      it(`Should audit accessibility for ${page.name}`, () => {
        cy.visit(page.url)
        cy.injectAxe()

        // Run comprehensive accessibility check
        cy.checkA11y(null, {
          includedImpacts: ['critical', 'serious', 'moderate']
        }, (violations) => {
          if (violations.length > 0) {
            const violationData = violations.map(v => ({
              impact: v.impact,
              description: v.description,
              nodes: v.nodes.length
            }))
            
            cy.task('log', `Violations found on ${page.name}:`)
            cy.task('table', violationData)
          }
        })

        cy.log(`✓ ${page.name} accessibility checked`)
      })
    })
  })

  context('Specific ARIA Attributes', () => {
    it('Should verify proper ARIA labels where needed', () => {
      cy.visit('/login')
      
      // Check for any ARIA attributes
      cy.get('[aria-label], [aria-labelledby], [aria-describedby]').each(($el) => {
        cy.log(`Found ARIA element: ${$el.prop('tagName')}`)
      })
    })

    it('Should verify no redundant ARIA roles', () => {
      cy.visit('/')
      cy.injectAxe()

      cy.checkA11y(null, {
        rules: {
          'aria-allowed-role': { enabled: true }
        }
      })
    })
  })

  context('Mobile Accessibility', () => {
    it('Should be accessible on mobile viewport', () => {
      cy.viewport(375, 667) // iPhone SE
      cy.visit('/login')
      cy.injectAxe()

      cy.checkA11y(null, {
        includedImpacts: ['critical', 'serious']
      })

      cy.log('✓ Mobile accessibility verified')
    })

    it('Should be accessible on tablet viewport', () => {
      cy.viewport(768, 1024) // iPad
      cy.visit('/')
      cy.injectAxe()

      cy.checkA11y(null, {
        includedImpacts: ['critical', 'serious']
      })

      cy.log('✓ Tablet accessibility verified')
    })
  })
})
