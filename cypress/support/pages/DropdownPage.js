/**
 * Page Object Model for Dropdown Page
 */

class DropdownPage {
  get dropdown() {
    return cy.get('#dropdown')
  }

  visit() {
    cy.visit('/dropdown')
  }

  selectOption(value) {
    this.dropdown.select(value)
  }

  verifySelectedOption(value) {
    this.dropdown.should('have.value', value)
  }

  verifyOptionExists(text) {
    this.dropdown.find('option').contains(text).should('exist')
  }
}

export default DropdownPage
