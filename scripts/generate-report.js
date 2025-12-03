/**
 * Utility script to generate test reports
 * Can be extended to create custom HTML reports
 */

const fs = require('fs')
const path = require('path')

function generateReport() {
  console.log('📊 Generating test report...')
  
  const reportsDir = path.join(__dirname, '..', 'cypress', 'reports')
  
  if (!fs.existsSync(reportsDir)) {
    console.log('❌ Reports directory not found. Run tests first.')
    return
  }

  console.log('✅ Report generation complete!')
  console.log(`📁 Reports location: ${reportsDir}`)
}

// Run the report generator
if (require.main === module) {
  generateReport()
}

module.exports = { generateReport }
