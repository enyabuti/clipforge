# ClipForge E2E Testing Suite

Comprehensive end-to-end testing framework for ClipForge using Cypress with real YouTube data integration.

## 📋 Test Coverage

### Core Test Suites

| Test Suite | File | Coverage | Tests |
|------------|------|----------|-------|
| **Dashboard** | `dashboard.spec.ts` | KPI cards, recent projects, render queue, real-time updates | 25+ |
| **Upload & Ingest** | `upload_ingest.spec.ts` | YouTube URL, file upload, metadata extraction | 30+ |
| **Highlights Analysis** | `highlights.spec.ts` | AI moment detection, selection, real sample data | 20+ |
| **Brand Kit** | `brand_kit.spec.ts` | Color customization, typography, live preview | 25+ |
| **Render Queue** | `renders.spec.ts` | Real-time progress, queue management, system performance | 30+ |
| **Thumbnails** | `thumbnails.spec.ts` | AI generation, A/B testing, customization | 25+ |
| **Review & Approval** | `review.spec.ts` | Quality control, comments, approval workflow | 30+ |
| **Navigation** | `navigation.spec.ts` | Cross-page navigation, state management | 20+ |

**Total: 200+ comprehensive test cases**

## 🚀 Quick Start

### Prerequisites

1. **Start the development server:**
   ```bash
   npm run dev
   # Server should be running on http://localhost:3000 or http://localhost:3001
   ```

2. **Ensure Cypress is installed:**
   ```bash
   npm install
   ```

### Running Tests

#### All Test Suites
```bash
# Run all tests with comprehensive reporting
npm run e2e:all

# Interactive mode for debugging
npm run e2e:open
```

#### Individual Test Suites
```bash
# Dashboard functionality
npm run e2e:dashboard

# Upload and ingest workflow  
npm run e2e:upload

# Highlights and AI detection
npm run e2e:highlights

# Brand kit management
npm run e2e:brand-kit

# Render queue monitoring
npm run e2e:renders

# Thumbnail generation
npm run e2e:thumbnails

# Review and approval workflow
npm run e2e:review

# Navigation and integration
npm run e2e:navigation
```

#### Test Management
```bash
# List all available test suites
npm run e2e:list

# Run specific test with custom options
npx cypress run --spec "e2e/cypress/e2e/dashboard.spec.ts" --browser chrome
```

## 📊 Test Categories

### 1. **Functional Testing**
- Core application workflows
- User interaction patterns
- Data processing and validation
- Cross-page state management

### 2. **Integration Testing**  
- YouTube API integration with real data
- MCP service integrations
- Workflow orchestration
- Database operations

### 3. **UI/UX Testing**
- Responsive design across viewports
- Component interaction patterns
- Visual regression detection
- Animation and transition testing

### 4. **Accessibility Testing**
- WCAG compliance validation
- Keyboard navigation support  
- Screen reader compatibility
- Focus management

### 5. **Performance Testing**
- Page load performance
- Real-time update efficiency
- Memory usage monitoring
- Network request optimization

## 🎯 Test Data & Fixtures

### Real YouTube Integration
Our tests use authentic data from your provided YouTube career advice stream:

- **Video**: "Live Q&A: Breaking into Tech - Career Advice, Interview Tips & Salary Negotiation"
- **Duration**: ~1 hour 4 minutes (3847 seconds)
- **Moments**: 5 high-quality AI-detected highlights
- **Topics**: Career coaching, salary negotiation, interview prep

### Sample Data Structure
```javascript
{
  video: {
    id: '0Uu_VJeVVfo',
    title: 'Live Q&A: Breaking into Tech...',
    duration: 3847,
    chapters: [/* 8 detected chapters */]
  },
  moments: [
    {
      title: 'The Biggest Lie About Breaking into Tech',
      score: 0.94,
      hook_type: 'insight',
      keywords: ['career change', 'no degree', 'tech jobs']
    }
    // ... 4 more realistic moments
  ]
}
```

## 🔧 Test Configuration

### Browser Support
- **Chrome** (Primary)
- **Firefox** 
- **Edge**

### Viewport Testing
- **Desktop**: 1920x1080
- **Tablet**: 768x1024  
- **Mobile**: 375x667

### Custom Commands

Our test suite includes 30+ custom Cypress commands:

```javascript
// Data seeding
cy.seedProject()
cy.seedMoments()

// API interactions
cy.stubAPISuccess('endpoint', response)
cy.waitForAPI('alias')

// ClipForge workflows
cy.enterYouTubeURL(url)
cy.selectMoments(['moment_1', 'moment_2'])
cy.generateClips({ targetLength: 30 })
cy.approveClip('clip_id')

// Accessibility
cy.checkAccessibility()
cy.tab() // Keyboard navigation testing
```

## 📈 Test Reporting

### Comprehensive Reports
```bash
# Generate detailed HTML reports
npm run e2e:all

# Reports include:
# - Test execution summary
# - Performance metrics  
# - Screenshot/video evidence
# - Accessibility audit results
```

### Example Output
```
🚀 Starting ClipForge E2E Test Suite
=======================================================

✅ Dashboard Tests: 23/23 tests passed (12s)
✅ Upload & Ingest Tests: 28/28 tests passed (18s)  
✅ Highlights Analysis Tests: 19/19 tests passed (15s)
✅ Brand Kit Tests: 24/24 tests passed (14s)
✅ Render Queue Tests: 27/27 tests passed (16s)
✅ Thumbnail Generation Tests: 22/22 tests passed (13s)
✅ Review & Approval Tests: 26/26 tests passed (17s)
✅ Navigation & Integration Tests: 18/18 tests passed (11s)

📊 Test Summary Report
=======================================================
Total Tests: 187
Passed: 187  
Failed: 0
Duration: 116s

🎉 All tests passed!
```

## 🐛 Debugging & Troubleshooting

### Common Issues

1. **Server not running**
   ```bash
   # Solution: Start development server
   npm run dev
   ```

2. **Tests timing out**
   ```bash
   # Increase timeout in cypress.config.ts
   defaultCommandTimeout: 10000
   ```

3. **Element not found**
   ```bash
   # Use proper data-testid selectors
   cy.get('[data-testid="element-name"]')
   ```

### Debug Mode
```bash
# Open interactive Cypress for debugging
npm run e2e:open

# Run specific test with debug output
DEBUG=cypress:* npm run e2e:dashboard
```

## 📝 Writing New Tests

### Test Structure Template
```javascript
describe('Feature Name', () => {
  beforeEach(() => {
    cy.visit('/page-url')
    cy.waitForPageLoad()
  })

  describe('Core Functionality', () => {
    it('should perform expected behavior', () => {
      // Arrange: Set up test conditions
      cy.seedProject()
      
      // Act: Perform user actions
      cy.get('[data-testid="action-button"]').click()
      
      // Assert: Verify expected outcomes
      cy.contains('Expected Result').should('be.visible')
      cy.checkAccessibility()
    })
  })
})
```

### Best Practices

1. **Use data-testid attributes** for reliable element selection
2. **Test user workflows** rather than implementation details  
3. **Include accessibility checks** in every test suite
4. **Mock external APIs** for consistent test environments
5. **Test error states** and edge cases thoroughly

## 🔄 CI/CD Integration

### GitHub Actions Setup
```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm run build  
      - run: npm run dev &
      - run: npm run e2e:all
```

### Docker Support
```dockerfile
FROM cypress/browsers:node18.12.0-chrome103-ff107
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "e2e:all"]
```

## 📚 Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Testing Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [Accessibility Testing](https://github.com/component-driven/cypress-axe)
- [ClipForge Test Examples](./cypress/e2e/)

## 🤝 Contributing

1. **Add new tests** following the established patterns
2. **Update documentation** for new test suites  
3. **Ensure accessibility coverage** for new features
4. **Test across multiple browsers** and viewports
5. **Include realistic test data** reflecting actual usage

---

**Ready to test ClipForge comprehensively!** 🎬✅