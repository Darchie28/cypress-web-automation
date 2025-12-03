# Comprehensive Test Plan for "The Internet" Application

## Application Under Test
**Website:** https://the-internet.herokuapp.com/  
**Purpose:** A demo application specifically designed for testing automation tools

## Selection Rationale
"The Internet" by Heroku was chosen because:
- Contains diverse, realistic testing scenarios
- Publicly accessible with no authentication requirements for most features
- Includes challenging elements (dynamic content, JavaScript alerts, file uploads, etc.)
- Well-maintained and stable for reproducible tests
- Perfect for demonstrating various Cypress testing capabilities

---

## Test Categories and Cases

### 1. FUNCTIONAL TESTS

#### 1.1 Login Functionality (Form Authentication)
**Page:** `/login`
- **TC-F001:** Valid login with correct credentials
  - Username: `tomsmith`, Password: `SuperSecretPassword!`
  - Expected: Success message and redirect to secure area
  
- **TC-F002:** Invalid login with incorrect username
  - Username: `invaliduser`, Password: `SuperSecretPassword!`
  - Expected: Error message "Your username is invalid!"
  
- **TC-F003:** Invalid login with incorrect password
  - Username: `tomsmith`, Password: `wrongpassword`
  - Expected: Error message "Your password is invalid!"
  
- **TC-F004:** Empty credentials submission (Edge Case)
  - Expected: Error message displayed
  
- **TC-F005:** SQL Injection attempt (Security Edge Case)
  - Username: `' OR 1=1--`, Password: `anything`
  - Expected: Login rejected

#### 1.2 Dynamic Content
**Page:** `/dynamic_content`
- **Test Case 01:** Content changes on page refresh
  - Expected: Different images and text on each refresh
  
- **Test Case 02:** Dynamic elements are present
  - Expected: All 3 rows contain image and text

#### 1.3 Checkboxes
**Page:** `/checkboxes`
- **Test Case 03:** Toggle checkboxes
  - Expected: Checkboxes can be checked/unchecked
  
- **Test Case 04:** Verify initial state
  - Expected: Checkbox 1 unchecked, Checkbox 2 checked

#### 1.4 Dropdown List
**Page:** `/dropdown`
- **Test Case 05:** Select each option
  - Expected: Options 1 and 2 can be selected
  
- **Test Case 06:** Verify default selection
  - Expected: "Please select an option" is default

#### 1.5 JavaScript Alerts
**Page:** `/javascript_alerts`
- **Test Case 01:** Handle JS Alert
  - Expected: Alert displays and can be accepted
  
- **Test Case 02:** Handle JS Confirm (Accept)
  - Expected: Confirm accepted shows "You clicked: Ok"
  
- **Test Case 03:** Handle JS Confirm (Cancel)
  - Expected: Confirm cancelled shows "You clicked: Cancel"
  
- **Test Case 4:** Handle JS Prompt
  - Expected: Prompt with text input works correctly

#### 1.6 File Upload
**Page:** `/upload`
- **Test Case 5:** Upload valid file
  - Expected: File uploaded successfully
  
- **Test Case 6:** Upload without selecting file (Edge Case)
  - Expected: Appropriate handling

#### 1.7 File Download
**Page:** `/download`
- **Test Case 7:** Download file
  - Expected: File downloads successfully

#### 1.8 Hovers
**Page:** `/hovers`
- **Test Case 01:** Hover over each avatar
  - Expected: User information displayed on hover
  
- **Test Case 02:** Verify profile links
  - Expected: Each user has a profile link

#### 1.9 Dynamic Controls
**Page:** `/dynamic_controls`
- **Test Case 03:** Add/Remove checkbox dynamically
  - Expected: Checkbox added and removed with loading states
  
- **TC-F022:** Enable/Disable input dynamically
  - Expected: Input enabled and disabled with loading states

#### 1.10 Infinite Scroll
**Page:** `/infinite_scroll`
- **Test Case 04:** Content loads on scroll
  - Expected: New paragraphs loaded as user scrolls

---

### 2. API TESTS

#### 2.1 HTTP Status Codes
**Test Case 01:** GET request to /status_codes/200
  - Expected: 200 OK response
  
- **Test Case 02:** GET request to /status_codes/301
  - Expected: 301 Moved Permanently
  
- **Test Case 03:** GET request to /status_codes/404
  - Expected: 404 Not Found
  
- **Test Case 04:** GET request to /status_codes/500
  - Expected: 500 Internal Server Error

#### 2.2 Basic Auth API
**Endpoint:** `/basic_auth`
- **Test Case 05:** Authenticated API request
  - Credentials: admin:admin
  - Expected: 200 success with content
  
- **Test Case 06:** Unauthenticated API request
  - Expected: 401 Unauthorized

#### 2.3 Digest Authentication
**Endpoint:** `/digest_auth`
- **Test Case 07:** Digest auth API request
  - Expected: Proper authentication handling

---

### 3. PERFORMANCE TESTS

#### 3.1 Page Load Performance
- **Test Case 01:** Homepage load time
  - Metric: Time to interactive < 2 seconds
  
- **Test Case 02:** Login page load time
  - Metric: Time to interactive < 2 seconds
  
- **Test Case 03:** Dynamic content page load
  - Metric: Time to interactive < 3 seconds

#### 3.2 Network Performance
- **Test Case 04:** Number of HTTP requests
  - Metric: Baseline measurement for optimization
  
- **Test Case 05:** Total page size
  - Metric: < 1MB for main pages

#### 3.3 Interaction Performance
- **Test Case 06:** Form submission response time
  - Metric: < 1 second response
  
- **Test Case 07:** Dynamic element load time
  - Metric: < 500ms for dynamic controls

---

### 4. ACCESSIBILITY TESTS

#### 4.1 Homepage Accessibility
- **Test Case 01:** No critical accessibility violations
  - WCAG 2.1 Level A compliance
  
- **Test Case 02:** Keyboard navigation
  - All interactive elements accessible via keyboard

#### 4.2 Form Accessibility
- **Test Case 03:** Login form accessibility
  - Proper labels, ARIA attributes, focus management
  
- **Test Case 04:** Form validation messages
  - Screen reader friendly error messages

#### 4.3 Interactive Elements
- **Test Case 05:** Checkboxes and dropdowns
  - Proper labeling and keyboard support
  
- **Test Case 06:** Links and buttons
  - Adequate color contrast and focus indicators

#### 4.4 Content Accessibility
- **Test Case 07:** Images have alt text
  - All images have descriptive alternative text
  
- **Test Case 09:** Heading hierarchy
  - Proper H1-H6 structure

---

### 5. DEBUGGING DEMONSTRATION

#### 5.1 Intentional Error Scenarios
- **Test Case-01:** Selector mismatch error
  - Introduce incorrect selector
  - Debug using cy.pause() and cy.debug()

---

## Test Data

### Valid Credentials
- Username: `tomsmith`
- Password: `SuperSecretPassword!`

### Invalid Credentials
- Username: `invaliduser`
- Password: `wrongpassword`

### Test Files
- Sample upload file: `test-file.txt`
- Image file: `test-image.png`

---

## Test Environment

- **Base URL:** https://the-internet.herokuapp.com
- **Browsers:** Chrome, Firefox, Edge
- **Cypress Version:** 13.6.0
- **Node Version:** 18.x or higher

---

## Test Execution Strategy

1. **Functional Tests:** Run first to ensure core functionality
2. **API Tests:** Verify backend endpoints
3. **Performance Tests:** Measure baseline metrics
4. **Accessibility Tests:** Ensure WCAG compliance
5. **Debugging Tests:** Demonstrate debugging capabilities

---

## Success Criteria

- ✅ All functional tests pass with 100% success rate
- ✅ API tests verify all status codes and authentication
- ✅ Performance metrics meet defined thresholds
- ✅ Zero critical accessibility violations
- ✅ Debugging process clearly documented

---

## Edge Cases and Boundary Testing

1. **Empty inputs:** All forms tested with empty values
2. **Special characters:** XSS and SQL injection attempts
3. **Long inputs:** Maximum length testing
4. **Network conditions:** Timeout scenarios
5. **Browser compatibility:** Cross-browser testing
6. **Mobile viewport:** Responsive design testing

---

## Tools and Plugins

- **Cypress:** Main testing framework
- **cypress-axe:** Accessibility testing
- **Mochawesome:** Test reporting
- **Custom commands:** Reusable test utilities

---

## Reporting

- HTML reports generated after each run
- Screenshots on failure
- Video recording of test execution
- Performance metrics logged
- Accessibility report with violations
