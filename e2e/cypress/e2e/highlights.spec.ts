describe('Highlights Analysis', () => {
  beforeEach(() => {
    cy.visit('/highlights')
    cy.waitForPageLoad()
  })

  describe('Highlights Detection', () => {
    it('should display AI-detected moments from YouTube stream', () => {
      // Verify page header
      cy.contains('h1', 'Highlights').should('be.visible')
      cy.get('[data-testid="ai-detection-indicator"]').should('contain', 'AI Detection')
      cy.contains('moments detected').should('be.visible')

      // Check that real sample moments are loaded
      cy.get('[data-testid="moment-card"]').should('have.length.greaterThan', 0)
      
      // Verify first moment (career advice from sample data)
      cy.get('[data-testid="moment-card"]').first().within(() => {
        cy.contains('The Biggest Lie About Breaking into Tech').should('be.visible')
        cy.contains('High-impact opener about common misconception').should('be.visible')
        cy.get('[data-testid="moment-score"]').should('contain', '94')
        cy.get('[data-testid="hook-type-badge"]').should('contain', 'insight')
        cy.contains('4:27 - 5:12').should('be.visible') // Duration from sample data
      })
    })

    it('should display moment details and keywords', () => {
      cy.get('[data-testid="moment-card"]').first().within(() => {
        // Check moment metadata
        cy.get('[data-testid="moment-score"]').should('be.visible')
        cy.get('[data-testid="hook-type-badge"]').should('be.visible')
        cy.get('[data-testid="moment-duration"]').should('be.visible')
        
        // Check keywords from sample data
        cy.contains('career change').should('be.visible')
        cy.contains('no degree').should('be.visible')
        cy.contains('tech jobs').should('be.visible')
      })
    })

    it('should show different hook types with proper styling', () => {
      const hookTypes = ['insight', 'story', 'question']
      
      hookTypes.forEach((type) => {
        cy.get(`[data-testid="hook-type-${type}"]`).should('exist').then(($badge) => {
          // Verify hook type badges have proper styling
          expect($badge).to.have.class(`text-${type === 'insight' ? 'blue' : type === 'story' ? 'green' : 'purple'}-300`)
        })
      })
    })
  })

  describe('Moment Selection', () => {
    it('should select and deselect moments', () => {
      // Initially no moments selected
      cy.get('[data-testid="selected-count"]').should('contain', '0 selected')
      
      // Select first moment
      cy.get('[data-testid="moment-card"]').first().click()
      cy.get('[data-testid="selected-count"]').should('contain', '1 selected')
      cy.get('[data-testid="moment-card"]').first().should('have.class', 'ring-2')
      
      // Select second moment
      cy.get('[data-testid="moment-card"]').eq(1).click()
      cy.get('[data-testid="selected-count"]').should('contain', '2 selected')
      
      // Deselect first moment
      cy.get('[data-testid="moment-card"]').first().click()
      cy.get('[data-testid="selected-count"]').should('contain', '1 selected')
    })

    it('should use bulk selection controls', () => {
      // Select all
      cy.get('[data-testid="select-all-btn"]').click()
      cy.get('[data-testid="selected-count"]').should('not.contain', '0 selected')
      
      // Clear all
      cy.get('[data-testid="clear-all-btn"]').click()
      cy.get('[data-testid="selected-count"]').should('contain', '0 selected')
    })

    it('should update statistics based on selection', () => {
      cy.get('[data-testid="moment-card"]').first().click()
      
      // Check stats update
      cy.get('[data-testid="selected-stat"]').should('contain', '1')
      cy.get('[data-testid="estimated-time-stat"]').should('not.contain', '0min')
      cy.get('[data-testid="avg-score-stat"]').should('not.contain', '0%')
    })
  })

  describe('Filtering and Settings', () => {
    it('should filter moments by minimum score', () => {
      // Get initial count
      cy.get('[data-testid="moment-card"]').its('length').then((initialCount) => {
        // Increase minimum score
        cy.get('[data-testid="score-filter-slider"]').invoke('val', 0.9).trigger('input')
        
        // Should show fewer moments
        cy.get('[data-testid="moment-card"]').should('have.length.lessThan', initialCount)
        
        // Verify displayed moments meet criteria
        cy.get('[data-testid="moment-card"]').each(($card) => {
          cy.wrap($card).within(() => {
            cy.get('[data-testid="moment-score"]').invoke('text').then((score) => {
              expect(parseInt(score)).to.be.greaterThan(89)
            })
          })
        })
      })
    })

    it('should adjust target clip length', () => {
      // Test different length options
      const lengths = [30, 45, 60]
      
      lengths.forEach((length) => {
        cy.get(`[data-testid="length-${length}s"]`).click()
        cy.get(`[data-testid="length-${length}s"]`).should('have.class', 'variant-default')
      })
    })
  })

  describe('Video Player Integration', () => {
    it('should display player controls', () => {
      cy.get('[data-testid="video-player"]').within(() => {
        cy.get('[data-testid="play-pause-btn"]').should('be.visible')
        cy.get('[data-testid="current-time"]').should('be.visible')
        cy.get('[data-testid="total-duration"]').should('be.visible')
        cy.get('[data-testid="volume-btn"]').should('be.visible')
      })
    })

    it('should show waveform visualization placeholder', () => {
      cy.get('[data-testid="waveform-container"]').should('be.visible')
      cy.contains('Waveform visualization').should('be.visible')
    })

    it('should show transcript placeholder', () => {
      cy.get('[data-testid="transcript-container"]').should('be.visible')
      cy.contains('Karaoke transcript view').should('be.visible')
    })

    it('should handle play/pause functionality', () => {
      cy.get('[data-testid="play-pause-btn"]').click()
      cy.get('[data-icon="pause"]').should('be.visible')
      
      cy.get('[data-testid="play-pause-btn"]').click()
      cy.get('[data-icon="play"]').should('be.visible')
    })
  })

  describe('Clip Generation', () => {
    it('should enable generate button when moments selected', () => {
      // Button should be disabled initially
      cy.get('[data-testid="generate-clips-btn"]').should('be.disabled')
      
      // Select a moment
      cy.get('[data-testid="moment-card"]').first().click()
      
      // Button should be enabled
      cy.get('[data-testid="generate-clips-btn"]').should('not.be.disabled')
      cy.get('[data-testid="generate-clips-btn"]').should('contain', '(1)')
    })

    it('should show clip generation flow', () => {
      cy.get('[data-testid="moment-card"]').first().click()
      cy.get('[data-testid="generate-clips-btn"]').click()
      
      // Should navigate to renders page or show generation dialog
      cy.url().should('match', /\/(renders|generate)/)
    })

    it('should validate selection before generation', () => {
      // Without selecting any moments
      cy.get('[data-testid="generate-clips-btn"]').should('be.disabled')
      
      // Tooltip or message should explain why disabled
      cy.get('[data-testid="generate-clips-btn"]').trigger('mouseover')
      cy.contains('Select at least one moment').should('be.visible')
    })
  })

  describe('Real Data Integration', () => {
    it('should display career coaching moments correctly', () => {
      // Check for specific moments from sample data
      const expectedMoments = [
        'The Biggest Lie About Breaking into Tech',
        'How I Increased My Offer by $25K in One Email',
        'The Interview Question That Scares Everyone',
        'Stop Networking the Wrong Way'
      ]

      expectedMoments.forEach((moment) => {
        cy.contains(moment).should('be.visible')
      })
    })

    it('should show realistic AI confidence scores', () => {
      cy.get('[data-testid="moment-card"]').each(($card) => {
        cy.wrap($card).within(() => {
          cy.get('[data-testid="moment-score"]').invoke('text').then((score) => {
            const scoreNum = parseInt(score)
            expect(scoreNum).to.be.within(70, 100) // Realistic AI confidence range
          })
        })
      })
    })

    it('should display proper YouTube video context', () => {
      // Should reference the career advice stream
      cy.contains('Live Q&A: Breaking into Tech').should('be.visible')
      cy.contains('30:47').should('be.visible') // Total duration
    })
  })

  describe('Accessibility', () => {
    it('should be keyboard navigable', () => {
      // Focus management
      cy.get('[data-testid="moment-card"]').first().focus()
      cy.focused().should('have.attr', 'tabindex', '0')
      
      // Keyboard selection
      cy.focused().type(' ') // Space to select
      cy.get('[data-testid="selected-count"]').should('contain', '1 selected')
    })

    it('should have proper ARIA attributes', () => {
      cy.get('[data-testid="moment-card"]').each(($card) => {
        cy.wrap($card).should('have.attr', 'role', 'button')
        cy.wrap($card).should('have.attr', 'aria-label')
      })

      cy.get('[data-testid="score-filter-slider"]').should('have.attr', 'aria-label')
    })

    it('should announce selection changes', () => {
      cy.get('[data-testid="selection-region"]').should('have.attr', 'aria-live', 'polite')
    })

    it('should pass accessibility audit', () => {
      cy.checkAccessibility()
    })
  })

  describe('Error Handling', () => {
    it('should handle moment loading failures', () => {
      cy.intercept('GET', '**/api/moments', { statusCode: 500 }).as('momentsError')
      
      cy.visit('/highlights')
      cy.wait('@momentsError')
      
      cy.contains('Failed to load moments').should('be.visible')
      cy.get('[data-testid="retry-moments-btn"]').should('be.visible')
    })

    it('should handle empty moments state', () => {
      cy.intercept('GET', '**/api/moments', { body: { moments: [] } }).as('emptyMoments')
      
      cy.visit('/highlights')
      cy.wait('@emptyMoments')
      
      cy.contains('No moments detected').should('be.visible')
      cy.contains('Try adjusting the minimum score').should('be.visible')
    })
  })

  describe('Performance', () => {
    it('should load moments efficiently', () => {
      cy.window().its('performance').invoke('now').then((startTime) => {
        cy.get('[data-testid="moment-card"]').should('have.length.greaterThan', 0)
        cy.window().its('performance').invoke('now').then((endTime) => {
          expect(endTime - startTime).to.be.lessThan(1500)
        })
      })
    })

    it('should handle large numbers of moments', () => {
      // Mock response with many moments
      const manyMoments = Array.from({ length: 50 }, (_, i) => ({
        id: `moment_${i}`,
        title: `Sample Moment ${i}`,
        score: 0.8 + (Math.random() * 0.2),
        start_s: i * 60,
        end_s: (i + 1) * 60
      }))

      cy.intercept('GET', '**/api/moments', { body: { moments: manyMoments } }).as('manyMoments')
      
      cy.visit('/highlights')
      cy.wait('@manyMoments')
      
      // Should render without performance issues
      cy.get('[data-testid="moment-card"]').should('have.length', 50)
      
      // Should be scrollable
      cy.get('[data-testid="moments-list"]').should('be.visible')
      cy.get('[data-testid="moments-list"]').scrollTo('bottom')
    })
  })
})