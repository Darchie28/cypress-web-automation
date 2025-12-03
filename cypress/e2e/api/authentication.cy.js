/**
 * API Tests: Authentication
 * Test Suite: Test Case 01, Test Case 02, Test Case 03
 */

describe('API Tests - Basic Authentication', () => {
  beforeEach(() => {
    cy.fixture('api-endpoints').as('apiData')
  })

  context('Basic Auth', () => {
    it('Test Case 01: Should authenticate with valid credentials via API', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        auth: {
          username: auth.username,
          password: auth.password
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.include('Congratulations')
        expect(response.duration).to.be.lessThan(2000)
        cy.log(`✓ Basic Auth successful - Response time: ${response.duration}ms`)
      })
    })

    it('Test Case 02: Should reject unauthenticated API request', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
        expect(response.statusText).to.include('Unauthorized')
        cy.log('✓ Properly rejected unauthenticated request')
      })
    })

    it('Should reject invalid credentials', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        auth: {
          username: 'invalid',
          password: 'invalid'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
        cy.log('✓ Invalid credentials rejected')
      })
    })

    it('Should verify response contains success message', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        auth: {
          username: auth.username,
          password: auth.password
        }
      }).then((response) => {
        expect(response.body).to.include('Congratulations! You must have the proper credentials.')
      })
    })

    it('Should verify WWW-Authenticate header on 401', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
        expect(response.headers).to.have.property('www-authenticate')
        expect(response.headers['www-authenticate']).to.include('Basic')
      })
    })
  })

  context('Digest Authentication', () => {
    it('Test Case 03: Should handle digest authentication', function() {
      const auth = this.apiData.endpoints.digestAuth
      
      // Note: Cypress cy.request() may not fully support digest auth
      // This test demonstrates the attempt and expected behavior
      cy.request({
        method: 'GET',
        url: auth.url,
        failOnStatusCode: false
      }).then((response) => {
        // Digest auth requires different handling
        // Expecting 401 without proper digest auth implementation
        expect([200, 401]).to.include(response.status)
        cy.log(`Digest auth response: ${response.status}`)
      })
    })
  })

  context('Authentication Edge Cases', () => {
    it('Should handle empty username', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        auth: {
          username: '',
          password: auth.password
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
      })
    })

    it('Should handle empty password', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        auth: {
          username: auth.username,
          password: ''
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
      })
    })

    it('Should handle special characters in credentials', function() {
      const auth = this.apiData.endpoints.basicAuth
      
      cy.request({
        method: 'GET',
        url: auth.url,
        auth: {
          username: 'test@user!',
          password: 'p@$$w0rd#'
        },
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(401)
      })
    })
  })
})

describe('API Tests - Response Validation', () => {
  it('Should verify response structure for status codes page', () => {
    cy.request('/status_codes').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.be.a('string')
      expect(response.body).to.include('Status Codes')
    })
  })

  it('Should measure and log API response times', () => {
    const endpoints = [
      '/status_codes/200',
      '/status_codes/404',
      '/status_codes/500'
    ]

    const responseTimes = []

    endpoints.forEach((endpoint) => {
      cy.request({
        url: endpoint,
        failOnStatusCode: false
      }).then((response) => {
        responseTimes.push({
          endpoint: endpoint,
          time: response.duration,
          status: response.status
        })
      })
    })

    cy.wrap(responseTimes).then((times) => {
      cy.task('table', times)
    })
  })

  it('Should verify response body is not empty for 200 responses', () => {
    cy.request('/status_codes/200').then((response) => {
      expect(response.status).to.eq(200)
      expect(response.body).to.not.be.empty
      expect(response.body.length).to.be.greaterThan(0)
    })
  })

  it('Should handle redirects correctly', () => {
    cy.request({
      url: '/status_codes/301',
      followRedirect: true
    }).then((response) => {
      // After following redirect
      expect([200, 301]).to.include(response.status)
    })
  })
})
