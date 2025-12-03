/**
 * Functional Tests: Checkboxes and Dropdowns
 * Test Suite: TC-F008 to TC-F011
 */

import CheckboxesPage from '../../support/pages/CheckboxesPage'
import DropdownPage from '../../support/pages/DropdownPage'

describe('Checkboxes Functionality Tests', () => {
  const checkboxesPage = new CheckboxesPage()

  beforeEach(() => {
    checkboxesPage.visit()
  })

  it('TC-F008: Should toggle checkboxes on and off', () => {
    // Verify initial state
    checkboxesPage.verifyCheckboxUnchecked(1)
    checkboxesPage.verifyCheckboxChecked(2)

    // Toggle first checkbox
    checkboxesPage.toggleCheckbox(1)
    checkboxesPage.verifyCheckboxChecked(1)

    // Toggle first checkbox again
    checkboxesPage.toggleCheckbox(1)
    checkboxesPage.verifyCheckboxUnchecked(1)

    // Toggle second checkbox
    checkboxesPage.toggleCheckbox(2)
    checkboxesPage.verifyCheckboxUnchecked(2)
  })

  it('TC-F009: Should verify initial state of checkboxes', () => {
    // First checkbox should be unchecked
    checkboxesPage.verifyCheckboxUnchecked(1)
    
    // Second checkbox should be checked
    checkboxesPage.verifyCheckboxChecked(2)
  })

  it('Should allow checking both checkboxes simultaneously', () => {
    checkboxesPage.toggleCheckbox(1)
    
    // Both should now be checked
    checkboxesPage.verifyCheckboxChecked(1)
    checkboxesPage.verifyCheckboxChecked(2)
  })

  it('Should handle rapid clicking', () => {
    // Click multiple times rapidly
    for (let i = 0; i < 5; i++) {
      checkboxesPage.toggleCheckbox(1)
    }
    
    // Should end up checked (odd number of clicks)
    checkboxesPage.verifyCheckboxChecked(1)
  })
})

describe('Dropdown Functionality Tests', () => {
  const dropdownPage = new DropdownPage()

  beforeEach(() => {
    dropdownPage.visit()
  })

  it('TC-F010: Should select each dropdown option', () => {
    // Select Option 1
    dropdownPage.selectOption('1')
    dropdownPage.verifySelectedOption('1')

    // Select Option 2
    dropdownPage.selectOption('2')
    dropdownPage.verifySelectedOption('2')
  })

  it('TC-F011: Should verify default dropdown selection', () => {
    // Default option should be selected
    dropdownPage.dropdown.should('have.value', '')
    dropdownPage.dropdown.find('option:selected').should('contain', 'Please select an option')
  })

  it('Should verify all dropdown options exist', () => {
    dropdownPage.verifyOptionExists('Please select an option')
    dropdownPage.verifyOptionExists('Option 1')
    dropdownPage.verifyOptionExists('Option 2')
  })

  it('Should maintain selection after page interaction', () => {
    dropdownPage.selectOption('1')
    dropdownPage.verifySelectedOption('1')
    
    // Click elsewhere on page
    cy.get('h3').click()
    
    // Selection should persist
    dropdownPage.verifySelectedOption('1')
  })

  it('Should count total dropdown options', () => {
    dropdownPage.dropdown.find('option').should('have.length', 3)
  })
})
