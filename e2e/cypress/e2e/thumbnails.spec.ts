describe('Thumbnail Generation', () => {
  beforeEach(() => {
    cy.visit('/thumbnails')
    cy.waitForPageLoad()
  })

  describe('Thumbnail Overview', () => {
    it('should display thumbnail generation interface', () => {
      // Verify page header
      cy.contains('h1', 'Thumbnails').should('be.visible')
      cy.get('[data-testid="ai-generated-indicator"]').should('contain', 'AI Generated')
      cy.contains('Create eye-catching thumbnails').should('be.visible')
    })

    it('should show clip selection interface', () => {
      cy.contains('h2', 'Select Clip').should('be.visible')
      
      // Should show available clips from sample data
      cy.get('[data-testid="clip-card"]').should('have.length.greaterThan', 0)
      
      // Check first clip card
      cy.get('[data-testid="clip-card"]').first().within(() => {
        cy.contains('The Biggest Lie About Breaking into Tech').should('be.visible')
        cy.contains('9:16').should('be.visible') // Format
        cy.contains('45s').should('be.visible') // Duration
        cy.contains('Score:').should('be.visible')
        cy.contains('views').should('be.visible')
      })
    })
  })

  describe('Clip Selection', () => {
    it('should select clips for thumbnail generation', () => {
      // Select first clip
      cy.get('[data-testid="clip-card"]').first().click()
      cy.get('[data-testid="clip-card"]').first().should('have.class', 'ring-2')
      
      // Should load thumbnail variants
      cy.get('[data-testid="thumbnail-variant"]').should('exist')
    })

    it('should display clip performance data', () => {
      cy.get('[data-testid="clip-card"]').first().within(() => {
        // Should show view count from sample data
        cy.get('[data-testid="clip-views"]').invoke('text').then((views) => {
          expect(parseInt(views.replace(/,/g, ''))).to.be.greaterThan(0)
        })
        
        // Should show clip metadata
        cy.contains('94%').should('be.visible') // Score from sample
      })
    })
  })

  describe('Thumbnail Variants', () => {
    beforeEach(() => {
      cy.get('[data-testid="clip-card"]').first().click()
    })

    it('should display generated thumbnail variants', () => {
      cy.contains('h2', 'Generated Variants').should('be.visible')
      
      // Should show multiple variants
      cy.get('[data-testid="thumbnail-variant"]').should('have.length.greaterThan', 0)
      
      // Check first variant
      cy.get('[data-testid="thumbnail-variant"]').first().within(() => {
        cy.get('[data-testid="thumbnail-preview"]').should('be.visible')
        cy.get('[data-testid="style-badge"]').should('be.visible')
        cy.get('[data-testid="performance-score"]').should('be.visible')
        cy.contains('likes').should('be.visible')
        cy.contains('CTR').should('be.visible')
      })
    })

    it('should show different thumbnail styles', () => {
      const styles = ['bold', 'minimal', 'dramatic', 'question']
      
      styles.forEach((style) => {
        cy.get(`[data-testid="style-${style}"]`).should('exist')
      })
    })

    it('should display performance metrics', () => {
      cy.get('[data-testid="thumbnail-variant"]').first().within(() => {
        // Check performance score
        cy.get('[data-testid="performance-score"]').invoke('text').then((score) => {
          const scoreNum = parseFloat(score)
          expect(scoreNum).to.be.within(1, 10)
        })
        
        // Check CTR
        cy.get('[data-testid="click-through-rate"]').should('contain', '%')
        
        // Check engagement metrics
        cy.get('[data-testid="likes-count"]').should('be.visible')
        cy.get('[data-testid="comments-count"]').should('be.visible')
      })
    })

    it('should show hover actions on thumbnails', () => {
      cy.get('[data-testid="thumbnail-variant"]').first().trigger('mouseover')
      
      // Hover actions should appear
      cy.get('[data-testid="thumbnail-actions"]').should('be.visible')
      cy.get('[data-testid="preview-thumbnail-btn"]').should('be.visible')
      cy.get('[data-testid="download-thumbnail-btn"]').should('be.visible')
      cy.get('[data-testid="copy-thumbnail-btn"]').should('be.visible')
    })
  })

  describe('Thumbnail Customization', () => {
    beforeEach(() => {
      cy.get('[data-testid="clip-card"]').first().click()
    })

    it('should display customization panel', () => {
      cy.contains('Customize').should('be.visible')
      
      // Should show customization controls
      cy.get('[data-testid="style-templates"]').should('be.visible')
      cy.get('[data-testid="title-text-input"]').should('be.visible')
      cy.get('[data-testid="font-size-controls"]').should('be.visible')
      cy.get('[data-testid="background-colors"]').should('be.visible')
      cy.get('[data-testid="text-position-controls"]').should('be.visible')
    })

    it('should allow style template selection', () => {
      const styles = ['bold', 'minimal', 'dramatic', 'question']
      
      styles.forEach((style) => {
        cy.get(`[data-testid="style-${style}-btn"]`).click()
        cy.get(`[data-testid="style-${style}-btn"]`).should('have.class', 'bg-')
      })
    })

    it('should allow text customization', () => {
      const newText = 'Custom Thumbnail Title'
      
      cy.get('[data-testid="title-text-input"]').clear().type(newText)
      cy.get('[data-testid="title-text-input"]').should('have.value', newText)
      
      // Preview should update
      cy.get('[data-testid="preview-generation-btn"]').click()
      cy.contains(newText).should('be.visible')
    })

    it('should allow font size adjustment', () => {
      const sizes = ['small', 'medium', 'large']
      
      sizes.forEach((size) => {
        cy.get(`[data-testid="font-${size}-btn"]`).click()
        cy.get(`[data-testid="font-${size}-btn"]`).should('have.class', 'variant-default')
      })
    })

    it('should allow background color selection', () => {
      const colors = ['#FF6B35', '#2563EB', '#DC2626', '#7C3AED', '#059669']
      
      colors.forEach((color) => {
        cy.get(`[data-testid="color-${color}"]`).click()
        
        // Preview should update with new color
        cy.get('[data-testid="live-preview"]').should('exist')
      })
    })

    it('should allow text position adjustment', () => {
      const positions = ['top', 'middle', 'bottom']
      
      positions.forEach((position) => {
        cy.get(`[data-testid="position-${position}-btn"]`).click()
        cy.get(`[data-testid="position-${position}-btn"]`).should('have.class', 'variant-default')
      })
    })
  })

  describe('Thumbnail Generation', () => {
    beforeEach(() => {
      cy.get('[data-testid="clip-card"]').first().click()
    })

    it('should generate new thumbnail variants', () => {
      cy.get('[data-testid="generate-new-btn"]').click()
      
      // Should show loading state
      cy.get('[data-testid="generate-new-btn"]').should('contain', 'Generating...')
      cy.get('[data-icon="refresh-cw"]').should('have.class', 'animate-spin')
      
      // Should complete after timeout
      cy.get('[data-testid="generate-new-btn"]').should('contain', 'Generate New', { timeout: 5000 })
    })

    it('should allow custom upload', () => {
      cy.get('[data-testid="custom-upload-btn"]').click()
      
      // Should show upload interface
      cy.get('[data-testid="upload-dialog"]').should('be.visible')
      cy.get('[data-testid="upload-input"]').should('exist')
    })

    it('should generate preview of customized thumbnail', () => {
      // Customize thumbnail
      cy.get('[data-testid="title-text-input"]').clear().type('Test Title')
      cy.get('[data-testid="color-#FF6B35"]').click()
      
      // Generate preview
      cy.get('[data-testid="preview-generation-btn"]').click()
      
      // Should show updated preview
      cy.get('[data-testid="live-preview"]').within(() => {
        cy.contains('Test Title').should('be.visible')
      })
    })
  })

  describe('A/B Testing', () => {
    beforeEach(() => {
      cy.get('[data-testid="clip-card"]').first().click()
    })

    it('should display A/B testing panel', () => {
      cy.contains('A/B Testing').should('be.visible')
      cy.contains('Test multiple variants to optimize engagement').should('be.visible')
      
      // Should show testing metrics
      cy.contains('Best Performer').should('be.visible')
      cy.contains('CTR Improvement').should('be.visible')
      cy.contains('Confidence').should('be.visible')
    })

    it('should show realistic A/B test results', () => {
      cy.get('[data-testid="best-performer"]').should('contain', 'Dramatic Style')
      cy.get('[data-testid="ctr-improvement"]').should('contain', '+23%')
      cy.get('[data-testid="confidence-level"]').should('contain', '95%')
    })

    it('should allow running new A/B tests', () => {
      cy.get('[data-testid="run-ab-test-btn"]').click()
      
      // Should show test setup or confirmation
      cy.get('[data-testid="ab-test-dialog"]').should('be.visible')
    })
  })

  describe('Thumbnail Actions', () => {
    beforeEach(() => {
      cy.get('[data-testid="clip-card"]').first().click()
    })

    it('should allow thumbnail download', () => {
      cy.get('[data-testid="thumbnail-variant"]').first().within(() => {
        cy.get('[data-testid="download-thumbnail-btn"]').click()
      })
      
      // Should trigger download
      cy.readFile('cypress/downloads').should('exist')
    })

    it('should allow downloading all thumbnails', () => {
      cy.get('[data-testid="download-all-btn"]').click()
      
      // Should start bulk download
      cy.contains('Preparing download').should('be.visible')
    })

    it('should copy thumbnail to clipboard', () => {
      cy.get('[data-testid="thumbnail-variant"]').first().within(() => {
        cy.get('[data-testid="copy-thumbnail-btn"]').click()
      })
      
      // Should show success feedback
      cy.contains('Copied to clipboard').should('be.visible')
    })

    it('should preview thumbnail in full size', () => {
      cy.get('[data-testid="thumbnail-variant"]').first().within(() => {
        cy.get('[data-testid="preview-thumbnail-btn"]').click()
      })
      
      // Should open full-size preview
      cy.get('[data-testid="thumbnail-preview-modal"]').should('be.visible')
      cy.get('[data-testid="full-size-thumbnail"]').should('be.visible')
    })
  })

  describe('Template Gallery', () => {
    beforeEach(() => {
      cy.get('[data-testid="clip-card"]').first().click()
    })

    it('should display template gallery', () => {
      cy.contains('Template Gallery').should('be.visible')
      
      // Should show template previews
      const templates = ['Insight Hook', 'Story Opener', 'Question Hook', 'Tip Reveal']
      
      templates.forEach((template) => {
        cy.contains(template).should('be.visible')
      })
    })

    it('should allow template export', () => {
      cy.get('[data-testid="export-templates-btn"]').click()
      
      // Should start template export process
      cy.contains('Exporting templates').should('be.visible')
    })
  })

  describe('Responsive Design', () => {
    it('should work on mobile devices', () => {
      cy.viewport('iphone-x')
      
      // Thumbnail grid should adapt
      cy.get('[data-testid="thumbnails-grid"]').should('have.class', 'grid-cols-1')
      
      // Customization panel should be accessible
      cy.get('[data-testid="customization-panel"]').should('be.visible')
    })

    it('should work on tablet devices', () => {
      cy.viewport('ipad-2')
      
      // Should maintain two-column layout
      cy.get('[data-testid="thumbnails-grid"]').should('have.class', 'md:grid-cols-2')
    })
  })

  describe('Accessibility', () => {
    it('should be keyboard navigable', () => {
      // Tab through interactive elements
      cy.get('body').tab()
      cy.focused().should('be.visible')
      
      // Thumbnail variants should be focusable
      cy.get('[data-testid="thumbnail-variant"]').first().focus()
      cy.focused().type('{enter}')
      
      // Should select thumbnail
      cy.get('[data-testid="thumbnail-variant"]').first().should('have.class', 'ring-2')
    })

    it('should have proper ARIA labels', () => {
      cy.get('[data-testid="thumbnail-variant"]').each(($variant) => {
        cy.wrap($variant).should('have.attr', 'role', 'button')
        cy.wrap($variant).should('have.attr', 'aria-label')
      })

      cy.get('[data-testid="title-text-input"]').should('have.attr', 'aria-label')
    })

    it('should announce generation progress', () => {
      cy.get('[data-testid="generation-status"]').should('have.attr', 'aria-live', 'polite')
    })

    it('should pass accessibility audit', () => {
      cy.checkAccessibility()
    })
  })

  describe('Error Handling', () => {
    it('should handle generation failures', () => {
      cy.intercept('POST', '**/api/thumbnails/generate', { statusCode: 500 }).as('generateError')
      
      cy.get('[data-testid="clip-card"]').first().click()
      cy.get('[data-testid="generate-new-btn"]').click()
      
      cy.wait('@generateError')
      
      // Should show error message
      cy.contains('Failed to generate thumbnails').should('be.visible')
      cy.get('[data-testid="retry-generation-btn"]').should('be.visible')
    })

    it('should handle upload failures', () => {
      cy.intercept('POST', '**/api/thumbnails/upload', { statusCode: 413 }).as('uploadError')
      
      cy.get('[data-testid="clip-card"]').first().click()
      cy.get('[data-testid="custom-upload-btn"]').click()
      
      // Mock file upload
      cy.get('[data-testid="upload-input"]').selectFile({
        contents: new Uint8Array(10 * 1024 * 1024), // 10MB file
        fileName: 'large-image.png',
        mimeType: 'image/png'
      })
      
      cy.wait('@uploadError')
      
      // Should show file size error
      cy.contains('File too large').should('be.visible')
    })

    it('should handle API failures gracefully', () => {
      cy.intercept('GET', '**/api/thumbnails/variants', { statusCode: 500 }).as('variantsError')
      
      cy.visit('/thumbnails')
      cy.wait('@variantsError')
      
      // Should show error state
      cy.contains('Failed to load thumbnail variants').should('be.visible')
    })
  })

  describe('Performance', () => {
    it('should load thumbnails efficiently', () => {
      cy.window().its('performance').invoke('now').then((startTime) => {
        cy.get('[data-testid="thumbnail-variant"]').should('exist')
        cy.window().its('performance').invoke('now').then((endTime) => {
          expect(endTime - startTime).to.be.lessThan(2000)
        })
      })
    })

    it('should handle image loading optimally', () => {
      // Images should have loading attributes
      cy.get('[data-testid="thumbnail-preview"] img').should('have.attr', 'loading', 'lazy')
      
      // Should have proper image optimization
      cy.get('[data-testid="thumbnail-preview"] img').should(($img) => {
        expect($img.attr('src')).to.match(/\.(webp|avif|jpg|png)$/i)
      })
    })
  })

  describe('Data Accuracy', () => {
    it('should display accurate performance metrics', () => {
      cy.get('[data-testid="clip-card"]').first().click()
      
      // Check performance scores are realistic
      cy.get('[data-testid="thumbnail-variant"]').each(($variant) => {
        cy.wrap($variant).within(() => {
          cy.get('[data-testid="performance-score"]').invoke('text').then((score) => {
            const scoreNum = parseFloat(score)
            expect(scoreNum).to.be.within(6, 10) // Realistic range
          })
        })
      })
    })

    it('should show consistent data with sample clips', () => {
      // First clip should match sample data
      cy.get('[data-testid="clip-card"]').first().within(() => {
        cy.contains('The Biggest Lie About Breaking into Tech').should('be.visible')
        cy.contains('12,400').should('be.visible') // Views from sample data
      })
    })
  })
})