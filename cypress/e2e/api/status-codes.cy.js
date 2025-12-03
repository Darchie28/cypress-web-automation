/**
 * API Tests: HTTP Status Codes
 * Test Suite: Test Case-01 to Test Case-04
 */

describe('API Tests - HTTP Status Codes', () => {
  beforeEach(() => {
    cy.fixture('api-endpoints').as('apiData')
  })

  context('Status Code Endpoints', () => {
    it('TC-A001: Should return 200 OK response', function() {
      const endpoint = this.apiData.endpoints.statusCodes.find(e => e.code === 200)
      
      cy.request({
        method: 'GET',
        url: endpoint.url,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.statusText).to.include('OK')
        expect(response.duration).to.be.lessThan(3000)
        cy.log(`✓ 200 OK - Response time: ${response.duration}ms`)
      })
    })

    it('Test Case-02: Should return 301 Moved Permanently', function() {
      const endpoint = this.apiData.endpoints.statusCodes.find(e => e.code === 301)
      
      cy.request({
        method: 'GET',
        url: endpoint.url,
        followRedirect: false,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(301)
        expect(response.statusText).to.include('Moved')
        cy.log(`✓ 301 Redirect - Response time: ${response.duration}ms`)
      })
    })

    it('Test Case-03: Should return 404 Not Found', function() {
      const endpoint = this.apiData.endpoints.statusCodes.find(e => e.code === 404)
      
      cy.request({
        method: 'GET',
        url: endpoint.url,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(404)
        expect(response.statusText).to.include('Not Found')
        expect(response.body).to.exist
        cy.log(`✓ 404 Not Found - Response time: ${response.duration}ms`)
      })
    })

    it('Test Case-04: Should return 500 Internal Server Error', function() {
      const endpoint = this.apiData.endpoints.statusCodes.find(e => e.code === 500)
      
      cy.request({
        method: 'GET',
        url: endpoint.url,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(500)
        expect(response.statusText).to.include('Internal Server Error')
        cy.log(`✓ 500 Error - Response time: ${response.duration}ms`)
      })
    })
  })

  context('All Status Codes', () => {
    it('Should test all status code endpoints from fixture', function() {
      this.apiData.endpoints.statusCodes.forEach((endpoint) => {
        cy.request({
          method: 'GET',
          url: endpoint.url,
          followRedirect: false,
          failOnStatusCode: false
        }).then((response) => {
          expect(response.status).to.eq(endpoint.code)
          cy.log(`✓ ${endpoint.code} ${endpoint.description}`)
        })
      })
    })

    it('Should verify response times are acceptable', function() {
      const maxResponseTime = Cypress.env('maxApiResponseTime') || 1000
      
      this.apiData.endpoints.statusCodes.forEach((endpoint) => {
        cy.request({
          method: 'GET',
          url: endpoint.url,
          failOnStatusCode: false
        }).then((response) => {
          expect(response.duration).to.be.lessThan(maxResponseTime)
          cy.log(`${endpoint.code}: ${response.duration}ms`)
        })
      })
    })
  })

  context('Response Headers', () => {
    it('Should verify response headers are present', () => {
      cy.request('/status_codes/200').then((response) => {
        expect(response.headers).to.have.property('content-type')
        expect(response.headers).to.have.property('server')
        cy.log('Headers verified:', response.headers)
      })
    })

    it('Should verify content-type header', () => {
      cy.request('/status_codes/200').then((response) => {
        expect(response.headers['content-type']).to.include('text/html')
      })
    })
  })

  context('Error Handling', () => {
    it('Should handle invalid endpoint gracefully', () => {
      cy.request({
        url: '/invalid-endpoint-that-does-not-exist',
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(404)
      })
    })

    it('Should verify 500 error contains error page', () => {
      cy.request({
        url: '/status_codes/500',
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(500)
        expect(response.body).to.exist
      })
    })
  })
})
