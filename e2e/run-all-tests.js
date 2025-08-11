#!/usr/bin/env node

/**
 * Comprehensive test runner for ClipForge Cypress tests
 * Runs all test suites with proper reporting and error handling
 */

const { execSync, spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

// Test configuration
const TEST_CONFIG = {
  suites: [
    {
      name: 'Dashboard Tests',
      file: 'dashboard.spec.ts',
      description: 'Core dashboard functionality and KPI displays'
    },
    {
      name: 'Upload & Ingest Tests', 
      file: 'upload_ingest.spec.ts',
      description: 'YouTube URL and file upload workflows'
    },
    {
      name: 'Highlights Analysis Tests',
      file: 'highlights.spec.ts', 
      description: 'AI moment detection and selection'
    },
    {
      name: 'Brand Kit Tests',
      file: 'brand_kit.spec.ts',
      description: 'Brand identity management and customization'
    },
    {
      name: 'Render Queue Tests',
      file: 'renders.spec.ts',
      description: 'Real-time render progress and queue management'
    },
    {
      name: 'Thumbnail Generation Tests',
      file: 'thumbnails.spec.ts',
      description: 'AI thumbnail generation and A/B testing'
    },
    {
      name: 'Review & Approval Tests',
      file: 'review.spec.ts',
      description: 'Quality control and approval workflows'
    },
    {
      name: 'Navigation & Integration Tests',
      file: 'navigation.spec.ts',
      description: 'Cross-page navigation and state management'
    }
  ],
  browsers: ['chrome', 'firefox', 'edge'],
  viewports: [
    { name: 'desktop', width: 1920, height: 1080 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 375, height: 667 }
  ]
}

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
}

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`)
}

function logHeader(message) {
  console.log('')
  log('='.repeat(60), 'cyan')
  log(` ${message}`, 'bright')
  log('='.repeat(60), 'cyan')
  console.log('')
}

function logSuite(suite) {
  log(`📋 ${suite.name}`, 'blue')
  log(`   ${suite.description}`, 'reset')
  console.log('')
}

function logResult(passed, failed, suite) {
  if (failed === 0) {
    log(`✅ ${suite.name}: All ${passed} tests passed!`, 'green')
  } else {
    log(`❌ ${suite.name}: ${passed} passed, ${failed} failed`, 'red')
  }
}

function runCommand(command, options = {}) {
  try {
    const result = execSync(command, { 
      encoding: 'utf8',
      stdio: 'pipe',
      ...options 
    })
    return { success: true, output: result }
  } catch (error) {
    return { success: false, error: error.message, output: error.stdout || error.stderr }
  }
}

function checkPrerequisites() {
  logHeader('🔍 Checking Prerequisites')
  
  // Check if development server is running
  log('Checking development server...', 'yellow')
  const serverCheck = runCommand('curl -s -I http://localhost:3000 || curl -s -I http://localhost:3001', { stdio: 'pipe' })
  
  if (!serverCheck.success) {
    log('❌ Development server not running', 'red')
    log('Please start the server with: npm run dev', 'yellow')
    process.exit(1)
  }
  
  log('✅ Development server is running', 'green')
  
  // Check Cypress installation
  log('Checking Cypress installation...', 'yellow')
  const cypressCheck = runCommand('npx cypress version')
  
  if (!cypressCheck.success) {
    log('❌ Cypress not installed properly', 'red')
    log('Please run: npm install', 'yellow')
    process.exit(1)
  }
  
  log('✅ Cypress is ready', 'green')
  console.log('')
}

function runTestSuite(suite, browser = 'chrome') {
  logSuite(suite)
  
  const command = `npx cypress run --spec "e2e/cypress/e2e/${suite.file}" --browser ${browser} --reporter json`
  const result = runCommand(command)
  
  if (result.success) {
    try {
      const report = JSON.parse(result.output)
      const stats = report.stats
      logResult(stats.passes, stats.failures, suite)
      
      return {
        suite: suite.name,
        passed: stats.passes,
        failed: stats.failures,
        duration: stats.duration
      }
    } catch (e) {
      log(`⚠️  Could not parse test results for ${suite.name}`, 'yellow')
      return { suite: suite.name, passed: 0, failed: 1, duration: 0 }
    }
  } else {
    log(`❌ ${suite.name}: Tests failed to run`, 'red')
    log(result.error, 'red')
    return { suite: suite.name, passed: 0, failed: 1, duration: 0 }
  }
}

function runAllTests() {
  logHeader('🚀 Starting ClipForge E2E Test Suite')
  
  checkPrerequisites()
  
  const results = []
  let totalPassed = 0
  let totalFailed = 0
  let totalDuration = 0
  
  // Run each test suite
  for (const suite of TEST_CONFIG.suites) {
    const result = runTestSuite(suite)
    results.push(result)
    totalPassed += result.passed
    totalFailed += result.failed
    totalDuration += result.duration
  }
  
  // Generate summary report
  logHeader('📊 Test Summary Report')
  
  log(`Total Tests: ${totalPassed + totalFailed}`, 'bright')
  log(`Passed: ${totalPassed}`, 'green')
  log(`Failed: ${totalFailed}`, totalFailed > 0 ? 'red' : 'green')
  log(`Duration: ${Math.round(totalDuration / 1000)}s`, 'blue')
  console.log('')
  
  // Detailed results
  log('Detailed Results:', 'bright')
  results.forEach(result => {
    const status = result.failed === 0 ? '✅' : '❌'
    const duration = Math.round(result.duration / 1000)
    log(`${status} ${result.suite}: ${result.passed}/${result.passed + result.failed} (${duration}s)`)
  })
  
  console.log('')
  
  // Generate HTML report if available
  if (fs.existsSync('cypress/reports')) {
    log('📄 HTML reports generated in: cypress/reports', 'cyan')
  }
  
  // Exit with appropriate code
  if (totalFailed > 0) {
    log('❌ Some tests failed', 'red')
    process.exit(1)
  } else {
    log('🎉 All tests passed!', 'green')
    process.exit(0)
  }
}

// Run specific test suite if provided
function runSingleSuite(suiteName) {
  const suite = TEST_CONFIG.suites.find(s => 
    s.name.toLowerCase().includes(suiteName.toLowerCase()) ||
    s.file.toLowerCase().includes(suiteName.toLowerCase())
  )
  
  if (!suite) {
    log(`❌ Test suite '${suiteName}' not found`, 'red')
    log('Available suites:', 'yellow')
    TEST_CONFIG.suites.forEach(s => log(`  - ${s.name} (${s.file})`))
    process.exit(1)
  }
  
  logHeader(`🎯 Running Single Test Suite: ${suite.name}`)
  checkPrerequisites()
  
  const result = runTestSuite(suite)
  
  if (result.failed > 0) {
    process.exit(1)
  }
}

// Command line interface
const args = process.argv.slice(2)

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
ClipForge E2E Test Runner

Usage:
  node run-all-tests.js              Run all test suites
  node run-all-tests.js --suite NAME Run specific test suite
  node run-all-tests.js --list       List available test suites
  node run-all-tests.js --help       Show this help

Examples:
  node run-all-tests.js --suite dashboard
  node run-all-tests.js --suite upload_ingest
  node run-all-tests.js --suite highlights
`)
  process.exit(0)
}

if (args.includes('--list')) {
  logHeader('📋 Available Test Suites')
  TEST_CONFIG.suites.forEach((suite, index) => {
    log(`${index + 1}. ${suite.name}`, 'blue')
    log(`   File: ${suite.file}`, 'reset')
    log(`   Description: ${suite.description}`, 'reset')
    console.log('')
  })
  process.exit(0)
}

const suiteIndex = args.indexOf('--suite')
if (suiteIndex !== -1 && args[suiteIndex + 1]) {
  runSingleSuite(args[suiteIndex + 1])
} else {
  runAllTests()
}