/**
 * Page Object Model for Checkboxes Page
 */

class CheckboxesPage {
  visit() {
    cy.visit('/checkboxes')
  }

  getCheckbox(index) {
    return cy.get('input[type="checkbox"]').eq(index - 1)
  }

  toggleCheckbox(index) {
    this.getCheckbox(index).click()
  }

  verifyCheckboxChecked(index) {
    this.getCheckbox(index).should('be.checked')
  }

  verifyCheckboxUnchecked(index) {
    this.getCheckbox(index).should('not.be.checked')
  }
}

export default CheckboxesPage
