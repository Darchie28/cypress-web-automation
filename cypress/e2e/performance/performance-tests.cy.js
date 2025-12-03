/**
 * Performance Tests
 * Test Suite: TC-P001 to TC-P007
 * 
 * Measures and validates performance metrics:
 * - Page load times
 * - Time to interactive
 * - Network performance
 * - Resource loading
 */

describe('Performance Tests - Page Load Times', () => {
  const maxLoadTime = Cypress.env('maxPageLoadTime') || 3000

  context('TC-P001 to TC-P003: Page Load Performance', () => {
    it('TC-P001: Should load homepage within acceptable time', () => {
      const startTime = performance.now()
      
      cy.visit('/')
      
      cy.window().then(() => {
        const loadTime = performance.now() - startTime
        
        cy.log(`Homepage loaded in ${loadTime.toFixed(2)}ms`)
        expect(loadTime).to.be.lessThan(maxLoadTime)
        
        cy.task('log', `✓ Homepage: ${loadTime.toFixed(2)}ms`)
      })
    })

    it('TC-P002: Should load login page within acceptable time', () => {
      cy.measurePageLoad('/login', maxLoadTime)
    })

    it('TC-P003: Should load dynamic content page within acceptable time', () => {
      cy.measurePageLoad('/dynamic_content', maxLoadTime)
    })

    it('Should load all critical pages efficiently', () => {
      const pages = [
        '/',
        '/login',
        '/checkboxes',
        '/dropdown',
        '/javascript_alerts',
        '/dynamic_content'
      ]

      const performanceData = []

      pages.forEach((page) => {
        const startTime = performance.now()
        
        cy.visit(page).then(() => {
          const loadTime = performance.now() - startTime
          
          performanceData.push({
            page: page,
            loadTime: `${loadTime.toFixed(2)}ms`,
            withinThreshold: loadTime < maxLoadTime ? '✓' : '✗'
          })
          
          expect(loadTime).to.be.lessThan(maxLoadTime)
        })
      })

      cy.wrap(performanceData).then((data) => {
        cy.task('table', data)
      })
    })
  })

  context('TC-P004 to TC-P005: Network Performance', () => {
    it('TC-P004: Should measure number of HTTP requests', () => {
      cy.visit('/', {
        onBeforeLoad: (win) => {
          // Track network requests
          win.resourceCount = 0
          
          const originalFetch = win.fetch
          win.fetch = function(...args) {
            win.resourceCount++
            return originalFetch.apply(this, args)
          }
        }
      })

      cy.window().then((win) => {
        cy.task('log', `Total resources loaded: ${win.resourceCount || 'N/A'}`)
      })

      // Check performance entries
      cy.window().then((win) => {
        const resources = win.performance.getEntriesByType('resource')
        cy.log(`Resources loaded: ${resources.length}`)
        
        // Log resource types
        const resourceTypes = {}
        resources.forEach((resource) => {
          const type = resource.initiatorType
          resourceTypes[type] = (resourceTypes[type] || 0) + 1
        })
        
        cy.task('log', 'Resource breakdown:')
        cy.task('table', Object.entries(resourceTypes).map(([type, count]) => ({
          type,
          count
        })))
      })
    })

    it('TC-P005: Should measure total page size', () => {
      cy.visit('/')

      cy.window().then((win) => {
        const resources = win.performance.getEntriesByType('resource')
        
        let totalSize = 0
        resources.forEach((resource) => {
          totalSize += resource.transferSize || 0
        })

        const sizeInKB = (totalSize / 1024).toFixed(2)
        const sizeInMB = (totalSize / (1024 * 1024)).toFixed(2)

        cy.log(`Total page size: ${sizeInKB}KB (${sizeInMB}MB)`)
        cy.task('log', `✓ Page size: ${sizeInKB}KB`)

        // Assert reasonable page size (adjust threshold as needed)
        expect(totalSize).to.be.lessThan(5 * 1024 * 1024) // Less than 5MB
      })
    })
  })

  context('TC-P006 to TC-P007: Interaction Performance', () => {
    it('TC-P006: Should measure form submission response time', () => {
      cy.visit('/login')

      const startTime = performance.now()

      cy.get('#username').type('tomsmith')
      cy.get('#password').type('SuperSecretPassword!')
      cy.get('button[type="submit"]').click()

      cy.get('#flash').should('be.visible').then(() => {
        const responseTime = performance.now() - startTime
        
        cy.log(`Form submission: ${responseTime.toFixed(2)}ms`)
        expect(responseTime).to.be.lessThan(2000)
        
        cy.task('log', `✓ Login form response: ${responseTime.toFixed(2)}ms`)
      })
    })

    it('TC-P007: Should measure dynamic element load time', () => {
      cy.visit('/dynamic_controls')

      const startTime = performance.now()

      cy.get('#input-example button').click()

      cy.get('#input-example input').should('be.enabled').then(() => {
        const loadTime = performance.now() - startTime
        
        cy.log(`Dynamic control enabled in: ${loadTime.toFixed(2)}ms`)
        expect(loadTime).to.be.lessThan(6000) // Reasonable time for this specific element
        
        cy.task('log', `✓ Dynamic element: ${loadTime.toFixed(2)}ms`)
      })
    })
  })

  context('Resource Loading Performance', () => {
    it('Should measure image load times', () => {
      cy.visit('/dynamic_content')

      cy.window().then((win) => {
        const resources = win.performance.getEntriesByType('resource')
        const images = resources.filter(r => r.initiatorType === 'img')

        cy.log(`Total images: ${images.length}`)

        images.forEach((img, index) => {
          const loadTime = img.duration
          cy.log(`Image ${index + 1}: ${loadTime.toFixed(2)}ms`)
          expect(loadTime).to.be.lessThan(2000)
        })
      })
    })

    it('Should measure CSS and JS load times', () => {
      cy.visit('/')

      cy.window().then((win) => {
        const resources = win.performance.getEntriesByType('resource')
        
        const css = resources.filter(r => r.initiatorType === 'link' || r.name.includes('.css'))
        const js = resources.filter(r => r.initiatorType === 'script' || r.name.includes('.js'))

        cy.log(`CSS files: ${css.length}`)
        cy.log(`JS files: ${js.length}`)

        const cssLoadTime = css.reduce((sum, r) => sum + r.duration, 0)
        const jsLoadTime = js.reduce((sum, r) => sum + r.duration, 0)

        cy.log(`Total CSS load time: ${cssLoadTime.toFixed(2)}ms`)
        cy.log(`Total JS load time: ${jsLoadTime.toFixed(2)}ms`)

        cy.task('log', `CSS: ${cssLoadTime.toFixed(2)}ms, JS: ${jsLoadTime.toFixed(2)}ms`)
      })
    })
  })

  context('Performance Metrics', () => {
    it('Should collect Navigation Timing metrics', () => {
      cy.visit('/')

      cy.window().then((win) => {
        const perfData = win.performance.timing
        const navigation = win.performance.getEntriesByType('navigation')[0]

        if (navigation) {
          const metrics = {
            'DNS Lookup': `${(navigation.domainLookupEnd - navigation.domainLookupStart).toFixed(2)}ms`,
            'TCP Connection': `${(navigation.connectEnd - navigation.connectStart).toFixed(2)}ms`,
            'Request Time': `${(navigation.responseStart - navigation.requestStart).toFixed(2)}ms`,
            'Response Time': `${(navigation.responseEnd - navigation.responseStart).toFixed(2)}ms`,
            'DOM Processing': `${(navigation.domComplete - navigation.domLoading).toFixed(2)}ms`,
            'Load Complete': `${(navigation.loadEventEnd - navigation.loadEventStart).toFixed(2)}ms`
          }

          cy.task('log', 'Navigation Timing Metrics:')
          cy.task('table', Object.entries(metrics).map(([metric, time]) => ({
            metric,
            time
          })))
        }
      })
    })

    it('Should measure Time to First Byte (TTFB)', () => {
      cy.visit('/')

      cy.window().then((win) => {
        const navigation = win.performance.getEntriesByType('navigation')[0]
        
        if (navigation) {
          const ttfb = navigation.responseStart - navigation.requestStart
          
          cy.log(`TTFB: ${ttfb.toFixed(2)}ms`)
          expect(ttfb).to.be.lessThan(1000)
          
          cy.task('log', `✓ TTFB: ${ttfb.toFixed(2)}ms`)
        }
      })
    })

    it('Should measure DOM Content Loaded time', () => {
      cy.visit('/')

      cy.window().then((win) => {
        const navigation = win.performance.getEntriesByType('navigation')[0]
        
        if (navigation) {
          const domContentLoaded = navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart
          
          cy.log(`DOM Content Loaded: ${domContentLoaded.toFixed(2)}ms`)
          
          cy.task('log', `✓ DOM Content Loaded: ${domContentLoaded.toFixed(2)}ms`)
        }
      })
    })
  })
})
