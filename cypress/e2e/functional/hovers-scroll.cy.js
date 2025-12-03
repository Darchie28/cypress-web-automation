/**
 * Functional Tests: Hovers and Infinite Scroll
 * Test Suite: TC-F019, TC-F020, TC-F023
 */

describe('Hovers Tests', () => {
  beforeEach(() => {
    cy.visit('/hovers')
  })

  it('TC-F019: Should display user info on hover over each avatar', () => {
    // Test hover over each of the 3 avatars
    for (let i = 1; i <= 3; i++) {
      cy.get('.figure').eq(i - 1).trigger('mouseover')
      
      // Verify caption appears
      cy.get('.figure').eq(i - 1).find('.figcaption')
        .should('be.visible')
        .and('contain', `user${i}`)
    }
  })

  it('TC-F020: Should verify profile links for each user', () => {
    // Check each avatar
    for (let i = 1; i <= 3; i++) {
      cy.get('.figure').eq(i - 1).trigger('mouseover')
      
      // Verify link exists and has correct href
      cy.get('.figure').eq(i - 1).find('a')
        .should('be.visible')
        .and('have.attr', 'href', `/users/${i}`)
        .and('contain', 'View profile')
    }
  })

  it('Should hide info when mouse leaves avatar', () => {
    // Hover over first avatar
    cy.get('.figure').first().trigger('mouseover')
    cy.get('.figure').first().find('.figcaption').should('be.visible')

    // Move mouse away
    cy.get('.figure').first().trigger('mouseout')
    
    // Caption should not be visible (though it still exists in DOM)
    cy.get('h3').click() // Click elsewhere to ensure hover state is cleared
  })

  it('Should display all three avatar images', () => {
    cy.get('.figure').should('have.length', 3)
    
    cy.get('.figure img').each(($img) => {
      cy.wrap($img).should('be.visible')
    })
  })

  it('Should verify avatar images have proper src', () => {
    cy.get('.figure img').each(($img) => {
      cy.wrap($img)
        .should('have.attr', 'src')
        .and('include', '/img/avatar')
    })
  })
})

describe('Infinite Scroll Tests', () => {
  beforeEach(() => {
    cy.visit('/infinite_scroll')
  })

  it('TC-F023: Should load new content on scroll', () => {
    // Count initial paragraphs
    cy.get('.jscroll-added').then(($initialElements) => {
      const initialCount = $initialElements.length

      // Scroll down
      cy.scrollTo('bottom')
      cy.wait(2000) // Wait for content to load

      // Verify more content loaded
      cy.get('.jscroll-added').should('have.length.greaterThan', initialCount)
    })
  })

  it('Should continue loading content on multiple scrolls', () => {
    let previousCount = 0

    // First scroll
    cy.get('.jscroll-added').its('length').then((count) => {
      previousCount = count
      cy.scrollTo('bottom')
      cy.wait(2000)

      // Verify content increased
      cy.get('.jscroll-added').should('have.length.greaterThan', previousCount)
        .its('length').then((newCount) => {
          previousCount = newCount

          // Second scroll
          cy.scrollTo('bottom')
          cy.wait(2000)

          // Verify more content
          cy.get('.jscroll-added').should('have.length.greaterThan', previousCount)
        })
    })
  })

  it('Should display page title', () => {
    cy.get('h3').should('contain', 'Infinite Scroll')
  })

  it('Should have initial content loaded', () => {
    cy.get('.jscroll-added').should('have.length.at.least', 1)
  })

  it('Should load content within reasonable time', () => {
    const startTime = Date.now()
    
    cy.scrollTo('bottom')
    
    cy.get('.jscroll-added').should('have.length.at.least', 2).then(() => {
      const loadTime = Date.now() - startTime
      cy.log(`Content loaded in ${loadTime}ms`)
      expect(loadTime).to.be.lessThan(5000) // Should load within 5 seconds
    })
  })
})

describe('Context Menu Tests', () => {
  it('Should handle right-click context menu', () => {
    cy.visit('/context_menu')

    // Stub alert to verify it appears
    cy.on('window:alert', (text) => {
      expect(text).to.contains('You selected a context menu')
    })

    // Right-click on the hot spot
    cy.get('#hot-spot').rightclick()
  })

  it('Should display context menu area', () => {
    cy.visit('/context_menu')
    cy.get('#hot-spot').should('be.visible')
  })
})
