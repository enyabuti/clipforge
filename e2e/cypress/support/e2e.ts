// Import commands
import './commands'

// Import plugins
import '@cypress/code-coverage/support'
import 'cypress-axe'

// Global configuration
Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore ResizeObserver errors that are common in modern browsers
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false
  }
  
  // Ignore network errors during development
  if (err.message.includes('NetworkError')) {
    return false
  }
  
  return true
})

// Set up before each test
beforeEach(() => {
  // Inject axe for accessibility testing
  cy.injectAxe()
  
  // Set up default viewport
  cy.viewport(1280, 720)
  
  // Clear any existing data
  cy.task('db:cleanup')
  
  // Seed fresh test data
  cy.task('db:seed')
  
  // Set up default API stubs
  setupDefaultAPIStubs()
})

// Clean up after each test
afterEach(() => {
  // Clear any data created during the test
  cy.task('db:cleanup')
})

function setupDefaultAPIStubs() {
  // Supadata API stubs
  cy.intercept('POST', '**/supadata/v1/youtube/extract', {
    statusCode: 200,
    body: {
      data: {
        title: 'How to Negotiate Your Salary Like a Pro - Tech Career Tips',
        duration: 1847,
        thumbnail_url: 'https://img.youtube.com/vi/test/maxresdefault.jpg',
        transcript: 'The biggest mistake in salary negotiation...',
        transcript_confidence: 0.94,
        chapters: [
          { title: 'Introduction', start_time: 0, end_time: 345 },
          { title: 'Research Phase', start_time: 345, end_time: 789 },
        ],
        description: 'Learn essential salary negotiation strategies...',
      },
    },
  }).as('fetchYouTubeMetadata')

  // VideoDB Director API stubs
  cy.intercept('POST', '**/videodb/director/v1/clips', {
    statusCode: 200,
    body: {
      job_id: 'test-job-123',
      status: 'queued',
    },
  }).as('createClip')

  cy.intercept('GET', '**/videodb/director/v1/clips/*/status', {
    statusCode: 200,
    body: {
      job_id: 'test-job-123',
      status: 'completed',
      result: {
        mp4_url: 'https://example.com/clip.mp4',
        srt_file: '1\n00:00:00,000 --> 00:00:05,000\nHello world',
        thumbnail_url: 'https://example.com/thumb.jpg',
        qc_metrics: {
          speech_confidence: 0.95,
          face_occlusion_detected: false,
          reframe_confidence: 0.88,
          audio_levels_ok: true,
        },
      },
    },
  }).as('getClipStatus')

  // Orshot API stubs
  cy.intercept('POST', '**/orshot/v1/thumbnails', {
    statusCode: 200,
    body: {
      job_id: 'thumb-job-456',
      status: 'completed',
      variants: [
        {
          variant_id: 'var-1',
          image_url: 'https://example.com/thumb1.jpg',
          headline: 'Salary Negotiation Secrets',
          composition_type: 'subject-center',
          confidence_score: 0.92,
        },
        {
          variant_id: 'var-2',
          image_url: 'https://example.com/thumb2.jpg',
          headline: 'NEVER Say This in Negotiations',
          composition_type: 'subject-left',
          confidence_score: 0.87,
        },
      ],
    },
  }).as('generateThumbnails')

  // LiGo API stubs
  cy.intercept('POST', '**/ligo/v1/posts/schedule', {
    statusCode: 200,
    body: {
      post_id: 'post-789',
      status: 'scheduled',
      scheduled_time: new Date(Date.now() + 3600000).toISOString(),
    },
  }).as('schedulePost')

  // Health check endpoints
  cy.intercept('GET', '**/supadata/v1/health', { statusCode: 200 })
  cy.intercept('GET', '**/videodb/director/v1/health', { statusCode: 200 })
  cy.intercept('GET', '**/orshot/v1/health', { statusCode: 200 })
  cy.intercept('GET', '**/ligo/v1/health', { statusCode: 200 })
}