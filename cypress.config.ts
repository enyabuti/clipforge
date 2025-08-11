import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000',
    supportFile: 'e2e/cypress/support/e2e.ts',
    specPattern: 'e2e/cypress/e2e/**/*.spec.ts',
    fixturesFolder: 'e2e/cypress/fixtures',
    screenshotsFolder: 'e2e/cypress/screenshots',
    videosFolder: 'e2e/cypress/videos',
    downloadsFolder: 'e2e/cypress/downloads',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    pageLoadTimeout: 30000,
    experimentalStudio: true,
    experimentalWebKitSupport: false,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    env: {
      coverage: true,
      codeCoverage: {
        exclude: 'cypress/**/*.*',
      },
    },
    setupNodeEvents(on, config) {
      // Code coverage plugin
      require('@cypress/code-coverage/task')(on, config)

      // Custom tasks for seeding data and API stubs
      on('task', {
        log(message) {
          console.log(message)
          return null
        },

        'db:seed': () => {
          // Seed test database with demo data
          return seedTestData()
        },

        'db:cleanup': () => {
          // Clean up test database
          return cleanupTestData()
        },

        'api:stub:supadata': (responses) => {
          // Set up API stubs for Supadata
          return setupSupadataStubs(responses)
        },

        'api:stub:videodb': (responses) => {
          // Set up API stubs for VideoDB Director
          return setupVideoDBStubs(responses)
        },

        'api:stub:orshot': (responses) => {
          // Set up API stubs for Orshot
          return setupOrshotStubs(responses)
        },

        'api:stub:ligo': (responses) => {
          // Set up API stubs for LiGo
          return setupLiGoStubs(responses)
        },
      })

      return config
    },
  },
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
    supportFile: 'e2e/cypress/support/component.ts',
    specPattern: 'apps/web/src/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 720,
  },
})

// Helper functions for test setup
function seedTestData() {
  // Mock implementation - in real app this would seed actual test data
  const seedData = {
    projects: [
      {
        id: 'test-project-1',
        title: 'Tech Career Advice Podcast #47',
        duration: 3420,
        status: 'completed',
        clips_generated: 12,
      },
      {
        id: 'test-project-2',
        title: 'Job Interview Masterclass',
        duration: 2850,
        status: 'needs_review',
        clips_generated: 8,
      },
    ],
    moments: [
      {
        id: 'moment-1',
        start_s: 145,
        end_s: 189,
        score: 0.92,
        title: 'The #1 Salary Negotiation Myth',
        hook_type: 'insight',
      },
    ],
    brandKit: {
      id: 'default-brand-kit',
      brand_name: 'ClipForge Demo',
      colors: {
        primary: '#F6C945',
        secondary: '#111111',
        accent: '#FFFFFF',
      },
    },
  }
  
  // In real implementation, would insert into test database
  console.log('Seeding test data:', seedData)
  return seedData
}

function cleanupTestData() {
  // Clean up test database
  console.log('Cleaning up test data')
  return null
}

function setupSupadataStubs(responses: any) {
  // Set up network stubs for Supadata API
  console.log('Setting up Supadata API stubs:', responses)
  return responses
}

function setupVideoDBStubs(responses: any) {
  // Set up network stubs for VideoDB Director API
  console.log('Setting up VideoDB API stubs:', responses)
  return responses
}

function setupOrshotStubs(responses: any) {
  // Set up network stubs for Orshot API
  console.log('Setting up Orshot API stubs:', responses)
  return responses
}

function setupLiGoStubs(responses: any) {
  // Set up network stubs for LiGo API
  console.log('Setting up LiGo API stubs:', responses)
  return responses
}