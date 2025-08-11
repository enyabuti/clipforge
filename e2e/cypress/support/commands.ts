// Custom commands for ClipForge testing

declare global {
  namespace Cypress {
    interface Chainable {
      // Authentication (for future use)
      login(email?: string, password?: string): Chainable<void>
      logout(): Chainable<void>
      
      // Data seeding
      seedProject(projectData?: Partial<any>): Chainable<any>
      seedMoments(moments?: any[]): Chainable<any>
      
      // API interactions
      waitForAPI(alias: string, timeout?: number): Chainable<void>
      stubAPISuccess(endpoint: string, response: any): Chainable<void>
      stubAPIError(endpoint: string, statusCode: number, error: string): Chainable<void>
      
      // UI helpers
      getByTestId(testId: string): Chainable<JQuery<HTMLElement>>
      waitForPageLoad(): Chainable<void>
      checkAccessibility(options?: any): Chainable<void>
      
      // ClipForge specific
      uploadVideoFile(fileName: string): Chainable<void>
      enterYouTubeURL(url: string): Chainable<void>
      selectMoments(momentIds: string[]): Chainable<void>
      generateClips(settings?: any): Chainable<void>
      approveClip(clipId: string): Chainable<void>
      scheduleToLinkedIn(clipId: string, settings?: any): Chainable<void>
      
      // Additional test helpers
      tab(): Chainable<JQuery<HTMLElement>>
      focused(): Chainable<JQuery<HTMLElement>>
      checkA11y(context?: any, options?: any): Chainable<void>
    }
  }
}

// Authentication commands
Cypress.Commands.add('login', (email = 'test@example.com', password = 'password') => {
  // Future implementation for authentication
  cy.log('Login command - not implemented yet')
})

Cypress.Commands.add('logout', () => {
  // Future implementation for logout
  cy.log('Logout command - not implemented yet')
})

// Data seeding commands
Cypress.Commands.add('seedProject', (projectData = {}) => {
  const defaultProject = {
    id: 'test-project-1',
    title: 'Test Video Project',
    duration: 1800,
    status: 'completed',
    ...projectData,
  }
  
  cy.task('db:seed').then(() => {
    cy.log('Project seeded:', defaultProject)
  })
})

Cypress.Commands.add('seedMoments', (moments = []) => {
  const defaultMoments = moments.length > 0 ? moments : [
    {
      id: 'moment-1',
      start_s: 100,
      end_s: 145,
      score: 0.9,
      title: 'Test Moment 1',
      hook_type: 'insight',
    },
  ]
  
  cy.task('db:seed', { moments: defaultMoments }).then(() => {
    cy.log('Moments seeded:', defaultMoments)
  })
})

// API interaction commands
Cypress.Commands.add('waitForAPI', (alias: string, timeout = 10000) => {
  cy.wait(`@${alias}`, { timeout })
})

Cypress.Commands.add('stubAPISuccess', (endpoint: string, response: any) => {
  cy.intercept('**/'+endpoint, {
    statusCode: 200,
    body: response,
  }).as(endpoint.replace(/[^a-zA-Z0-9]/g, ''))
})

Cypress.Commands.add('stubAPIError', (endpoint: string, statusCode: number, error: string) => {
  cy.intercept('**/'+endpoint, {
    statusCode,
    body: { error },
  }).as(endpoint.replace(/[^a-zA-Z0-9]/g, '') + 'Error')
})

// UI helper commands
Cypress.Commands.add('getByTestId', (testId: string) => {
  cy.get(`[data-testid="${testId}"]`)
})

Cypress.Commands.add('waitForPageLoad', () => {
  cy.get('body').should('be.visible')
  cy.get('[data-loading]').should('not.exist')
})

Cypress.Commands.add('checkAccessibility', (options = {}) => {
  cy.checkA11y(undefined, {
    rules: {
      'color-contrast': { enabled: true },
      'focus-order-semantics': { enabled: true },
      'keyboard-navigation': { enabled: true },
    },
    ...options,
  })
})

// ClipForge specific commands
Cypress.Commands.add('uploadVideoFile', (fileName: string) => {
  cy.get('input[type="file"]').selectFile(`e2e/cypress/fixtures/${fileName}`, {
    force: true,
  })
})

Cypress.Commands.add('enterYouTubeURL', (url: string) => {
  cy.get('input[placeholder*="youtube"]')
    .clear()
    .type(url)
    .should('have.value', url)
  
  cy.contains('button', 'Fetch from YouTube').click()
  cy.waitForAPI('fetchYouTubeMetadata')
})

Cypress.Commands.add('selectMoments', (momentIds: string[]) => {
  momentIds.forEach(id => {
    cy.getByTestId(`moment-${id}`).click()
    cy.getByTestId(`moment-${id}`).should('have.class', 'ring-primary')
  })
})

Cypress.Commands.add('generateClips', (settings = {}) => {
  const defaultSettings = {
    targetLength: 30,
    profanityBleep: true,
    ...settings,
  }
  
  // Set target length
  cy.contains('button', `${defaultSettings.targetLength}s`).click()
  
  // Set profanity bleep if needed
  if (defaultSettings.profanityBleep) {
    cy.get('[data-testid="profanity-toggle"]').should('have.class', 'bg-primary')
  }
  
  // Click generate clips
  cy.contains('button', /Generate Clips/).click()
  cy.waitForAPI('createClip')
})

Cypress.Commands.add('approveClip', (clipId: string) => {
  cy.getByTestId(`clip-${clipId}`)
    .find('[data-testid="approve-button"]')
    .click()
  
  cy.getByTestId(`clip-${clipId}`)
    .should('contain', 'Approved')
})

Cypress.Commands.add('scheduleToLinkedIn', (clipId: string, settings = {}) => {
  const defaultSettings = {
    scheduleTime: new Date(Date.now() + 3600000), // 1 hour from now
    template: 'tech-coach',
    ...settings,
  }
  
  cy.getByTestId(`clip-${clipId}`)
    .find('[data-testid="schedule-button"]')
    .click()
  
  // Select template
  cy.get('[data-testid="template-select"]').select(defaultSettings.template)
  
  // Set schedule time if provided
  if (defaultSettings.scheduleTime) {
    const dateStr = defaultSettings.scheduleTime.toISOString().slice(0, 16)
    cy.get('input[type="datetime-local"]').type(dateStr)
  }
  
  // Submit
  cy.contains('button', 'Schedule Post').click()
  cy.waitForAPI('schedulePost')
})

// Additional helper commands
Cypress.Commands.add('tab', { prevSubject: 'element' }, (subject) => {
  cy.wrap(subject).trigger('keydown', { key: 'Tab' })
  return cy.focused()
})

Cypress.Commands.add('focused', () => {
  return cy.focused()
})

// Accessibility testing
Cypress.Commands.add('checkA11y', (context?: any, options?: any) => {
  // Placeholder for cypress-axe integration
  cy.log('Accessibility check - cypress-axe integration needed')
  // In a real implementation, this would be:
  // cy.checkA11y(context, options)
})

// Export for TypeScript
export {}