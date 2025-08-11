describe('Upload & Ingest', () => {
  beforeEach(() => {
    cy.visit('/upload')
    cy.waitForPageLoad()
  })

  describe('YouTube URL Upload', () => {
    it('should fetch transcript and chapters from YouTube URL', () => {
      const testURL = 'https://youtube.com/watch?v=test123'
      
      // Enter YouTube URL
      cy.enterYouTubeURL(testURL)
      
      // Should show processing state
      cy.contains('Processing Your Video').should('be.visible')
      cy.contains('Fetching transcript and chapters').should('be.visible')
      
      // Wait for processing to complete
      cy.waitForAPI('fetchYouTubeMetadata')
      
      // Should display video metadata
      cy.contains('How to Negotiate Your Salary Like a Pro').should('be.visible')
      cy.contains('Duration:').should('be.visible')
      cy.contains('Transcript Status:').should('be.visible')
      cy.get('[data-testid="transcript-status"]').should('contain', 'Ready')
      
      // Should show chapters
      cy.contains('Detected Chapters').should('be.visible')
      cy.contains('Introduction').should('be.visible')
      cy.contains('Research Phase').should('be.visible')
      
      // Should have high confidence indicator
      cy.contains('High-quality transcript detected').should('be.visible')
      cy.contains('94% confidence').should('be.visible')
      
      // Analyze Highlights button should be enabled
      cy.contains('button', 'Analyze Highlights').should('not.be.disabled')
      
      // Check accessibility
      cy.checkAccessibility()
    })

    it('should handle invalid YouTube URLs gracefully', () => {
      cy.stubAPIError('supadata/v1/youtube/extract', 400, 'Invalid YouTube URL')
      
      const invalidURL = 'https://example.com/not-youtube'
      
      cy.get('input[placeholder*="youtube"]').type(invalidURL)
      cy.contains('button', 'Fetch from YouTube').click()
      
      cy.waitForAPI('supadata/v1/youtube/extract/Error')
      
      // Should show error state
      cy.contains('Error processing video').should('be.visible')
      cy.contains('Invalid YouTube URL').should('be.visible')
      
      // Should offer retry option
      cy.contains('button', 'Retry').should('be.visible')
    })

    it('should handle low transcript confidence', () => {
      // Stub API with low confidence response
      cy.stubAPISuccess('supadata/v1/youtube/extract', {
        data: {
          title: 'Low Quality Audio Video',
          duration: 600,
          transcript: 'unclear audio...',
          transcript_confidence: 0.72, // Below 0.85 threshold
          chapters: [],
        },
      })
      
      cy.enterYouTubeURL('https://youtube.com/watch?v=lowquality')
      
      // Should show needs review status
      cy.get('[data-testid="transcript-status"]').should('contain', 'Needs Review')
      cy.contains('transcript confidence below recommended threshold').should('be.visible')
      
      // Analyze button should still work but show warning
      cy.contains('button', 'Analyze Highlights').click()
      cy.contains('Low transcript quality may affect results').should('be.visible')
    })
  })

  describe('File Upload', () => {
    it('should upload video file and extract metadata', () => {
      // Use drag and drop upload
      cy.get('[data-testid="file-dropzone"]').as('dropzone')
      cy.uploadVideoFile('sample-video.mp4')
      
      // Should show upload progress
      cy.contains('Processing Your Video').should('be.visible')
      cy.contains('Uploading and extracting metadata').should('be.visible')
      
      // Progress bar should be visible and updating
      cy.get('[data-testid="upload-progress"]').should('be.visible')
      cy.get('[data-testid="upload-progress"]').should('have.attr', 'value').and('not.equal', '0')
      
      // Wait for completion
      cy.contains('Upload completed').should('be.visible', { timeout: 30000 })
      
      // Should display extracted metadata
      cy.contains('Duration:').should('be.visible')
      cy.contains('clips estimated').should('be.visible')
    })

    it('should handle file size validation', () => {
      // Mock large file upload
      const largeFile = new File(['x'.repeat(3 * 1024 * 1024 * 1024)], 'huge-video.mp4', {
        type: 'video/mp4',
      })
      
      cy.window().then((win) => {
        const dataTransfer = new win.DataTransfer()
        dataTransfer.items.add(largeFile)
        
        cy.get('[data-testid="file-dropzone"]').trigger('drop', {
          dataTransfer,
        })
      })
      
      // Should show file size error
      cy.contains('File too large').should('be.visible')
      cy.contains('Maximum size: 2GB').should('be.visible')
    })

    it('should handle unsupported file types', () => {
      cy.get('input[type="file"]').selectFile(
        {
          contents: Cypress.Buffer.from('fake pdf content'),
          fileName: 'document.pdf',
          mimeType: 'application/pdf',
        },
        { force: true }
      )
      
      // Should show file type error
      cy.contains('Unsupported file type').should('be.visible')
      cy.contains('Supported formats: MP4, MOV, AVI, MKV, WebM').should('be.visible')
    })
  })

  describe('Navigation Flow', () => {
    it('should navigate to highlights after successful upload', () => {
      cy.enterYouTubeURL('https://youtube.com/watch?v=test123')
      
      // Click Analyze Highlights button
      cy.contains('button', 'Analyze Highlights').click()
      
      // Should navigate to highlights page
      cy.url().should('include', '/highlights')
      cy.contains('Highlights').should('be.visible')
      cy.contains('moments detected').should('be.visible')
    })

    it('should maintain video data across page navigation', () => {
      cy.enterYouTubeURL('https://youtube.com/watch?v=test123')
      
      const videoTitle = 'How to Negotiate Your Salary Like a Pro'
      
      cy.contains('button', 'Analyze Highlights').click()
      cy.url().should('include', '/highlights')
      
      // Video title should still be available in highlights page
      cy.contains(videoTitle).should('be.visible')
    })
  })

  describe('Accessibility', () => {
    it('should be accessible with keyboard navigation', () => {
      // Test keyboard navigation through upload options
      cy.get('body').tab()
      cy.focused().should('have.attr', 'placeholder').and('include', 'youtube')
      
      // Tab to upload button
      cy.focused().tab()
      cy.focused().should('contain', 'Fetch from YouTube')
      
      // Tab to file upload area
      cy.focused().tab()
      cy.focused().should('have.attr', 'data-testid', 'file-dropzone')
      
      // Check overall accessibility
      cy.checkAccessibility()
    })

    it('should have proper ARIA labels and roles', () => {
      cy.get('[data-testid="file-dropzone"]')
        .should('have.attr', 'role', 'button')
        .should('have.attr', 'aria-label')
        .should('have.attr', 'tabindex', '0')
      
      cy.get('input[placeholder*="youtube"]')
        .should('have.attr', 'aria-label')
        .should('have.attr', 'type', 'url')
    })

    it('should announce upload progress to screen readers', () => {
      cy.uploadVideoFile('sample-video.mp4')
      
      // Progress region should have aria-live
      cy.get('[data-testid="upload-progress-region"]')
        .should('have.attr', 'aria-live', 'polite')
        .should('have.attr', 'aria-label')
      
      // Status text should be descriptive
      cy.contains('Uploading: 25% complete').should('be.visible')
    })
  })

  describe('Error Recovery', () => {
    it('should handle network errors gracefully', () => {
      // Simulate network error
      cy.intercept('POST', '**/supadata/v1/youtube/extract', { forceNetworkError: true }).as('networkError')
      
      cy.enterYouTubeURL('https://youtube.com/watch?v=test123')
      cy.wait('@networkError')
      
      // Should show network error
      cy.contains('Network error').should('be.visible')
      cy.contains('Check your connection').should('be.visible')
      
      // Retry button should work
      cy.contains('button', 'Retry').should('be.visible').click()
    })

    it('should handle API rate limiting', () => {
      cy.stubAPIError('supadata/v1/youtube/extract', 429, 'Rate limit exceeded')
      
      cy.enterYouTubeURL('https://youtube.com/watch?v=test123')
      
      // Should show rate limit message
      cy.contains('Rate limit exceeded').should('be.visible')
      cy.contains('Please try again in a few minutes').should('be.visible')
      
      // Should disable submit button temporarily
      cy.contains('button', 'Fetch from YouTube').should('be.disabled')
    })
  })
})