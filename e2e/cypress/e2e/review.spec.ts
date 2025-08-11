describe('Review & Approval Workflow', () => {
  beforeEach(() => {
    cy.visit('/review')
    cy.waitForPageLoad()
  })

  describe('Review Overview', () => {
    it('should display review and approval interface', () => {
      // Verify page header
      cy.contains('h1', 'Review & Approval').should('be.visible')
      cy.get('[data-testid="quality-control-indicator"]').should('contain', 'Quality Control')
      cy.contains('Review AI-generated clips').should('be.visible')

      // Should show stats overview
      cy.get('[data-testid="review-stat-card"]').should('have.length', 4)
      
      // Check stats cards
      cy.get('[data-testid="pending-reviews-stat"]').should('contain', 'Pending')
      cy.get('[data-testid="approved-reviews-stat"]').should('contain', 'Approved')
      cy.get('[data-testid="needs-changes-stat"]').should('contain', 'Needs Changes')
      cy.get('[data-testid="avg-score-stat"]').should('contain', 'Avg Score')
    })
  })

  describe('Review Queue', () => {
    it('should display review queue with realistic data', () => {
      cy.contains('h2', 'Review Queue').should('be.visible')
      
      // Should show review items
      cy.get('[data-testid="review-item"]').should('exist')
      
      // Check first review item (from sample data)
      cy.get('[data-testid="review-item"]').first().within(() => {
        cy.contains('The Biggest Lie About Breaking into Tech').should('be.visible')
        cy.get('[data-testid="review-status-badge"]').should('contain', 'Pending Review')
        cy.get('[data-testid="review-format"]').should('contain', '9:16')
        cy.get('[data-testid="review-score"]').should('contain', '94%')
        cy.contains('Sarah Chen').should('be.visible') // Assigned to
        cy.contains('ago').should('be.visible') // Time submitted
      })
    })

    it('should show different review statuses', () => {
      const statuses = ['pending', 'approved', 'needs_changes', 'rejected']
      
      statuses.forEach((status) => {
        cy.get(`[data-testid="status-${status}"]`).should('exist')
      })
    })

    it('should display priority indicators', () => {
      cy.get('[data-testid="review-item"]').first().within(() => {
        cy.get('[data-testid="priority-badge"]').should('be.visible')
        cy.get('[data-testid="priority-badge"]').should('contain.oneOf', ['high', 'medium', 'low'])
      })
    })

    it('should show assignee information', () => {
      cy.get('[data-testid="review-item"]').each(($item) => {
        cy.wrap($item).within(() => {
          cy.get('[data-testid="assignee"]').should('be.visible')
          cy.get('[data-icon="user"]').should('be.visible')
        })
      })
    })
  })

  describe('Review Item Selection', () => {
    it('should select review items for detailed review', () => {
      // Select first item
      cy.get('[data-testid="review-item"]').first().click()
      cy.get('[data-testid="review-item"]').first().should('have.class', 'ring-2')
      
      // Should load preview panel
      cy.get('[data-testid="review-preview"]').should('be.visible')
    })

    it('should display review item details', () => {
      cy.get('[data-testid="review-item"]').first().click()
      
      // Should show metadata
      cy.get('[data-testid="review-preview"]').within(() => {
        cy.contains('The Biggest Lie About Breaking into Tech').should('be.visible')
        cy.get('[data-testid="video-preview"]').should('be.visible')
      })
    })
  })

  describe('Video Preview', () => {
    beforeEach(() => {
      cy.get('[data-testid="review-item"]').first().click()
    })

    it('should display video player controls', () => {
      cy.get('[data-testid="video-preview"]').within(() => {
        cy.get('[data-testid="play-pause-btn"]').should('be.visible')
        cy.get('[data-testid="skip-back-btn"]').should('be.visible')
        cy.get('[data-testid="skip-forward-btn"]').should('be.visible')
        cy.get('[data-testid="volume-btn"]').should('be.visible')
        cy.get('[data-testid="fullscreen-btn"]').should('be.visible')
      })
    })

    it('should handle video playback controls', () => {
      cy.get('[data-testid="play-pause-btn"]').click()
      cy.get('[data-icon="pause"]').should('be.visible')
      
      cy.get('[data-testid="play-pause-btn"]').click()
      cy.get('[data-icon="play"]').should('be.visible')
    })

    it('should handle volume controls', () => {
      cy.get('[data-testid="volume-btn"]').click()
      cy.get('[data-icon="volume-x"]').should('be.visible')
      
      cy.get('[data-testid="volume-btn"]').click()
      cy.get('[data-icon="volume2"]').should('be.visible')
    })
  })

  describe('Review Actions', () => {
    beforeEach(() => {
      cy.get('[data-testid="review-item"]').first().click()
    })

    it('should allow approving clips', () => {
      // Should show approve button for pending items
      cy.get('[data-testid="approve-btn"]').should('be.visible')
      cy.get('[data-testid="approve-btn"]').should('contain', 'Approve')
      
      cy.get('[data-testid="approve-btn"]').click()
      
      // Should update status
      cy.get('[data-testid="review-status-badge"]').should('contain', 'Approved')
    })

    it('should allow rejecting clips', () => {
      cy.get('[data-testid="reject-btn"]').should('be.visible')
      cy.get('[data-testid="reject-btn"]').should('contain', 'Reject')
      
      cy.get('[data-testid="reject-btn"]').click()
      
      // Should show rejection reason dialog
      cy.get('[data-testid="rejection-dialog"]').should('be.visible')
      cy.get('[data-testid="rejection-reason"]').type('Quality issues with audio')
      cy.get('[data-testid="confirm-rejection"]').click()
      
      // Should update status
      cy.get('[data-testid="review-status-badge"]').should('contain', 'Rejected')
    })

    it('should allow requesting changes', () => {
      cy.get('[data-testid="request-changes-btn"]').click()
      
      // Should show change request dialog
      cy.get('[data-testid="changes-dialog"]').should('be.visible')
      cy.get('[data-testid="change-description"]').type('Please adjust audio levels at 0:23')
      cy.get('[data-testid="confirm-changes"]').click()
      
      // Should update status
      cy.get('[data-testid="review-status-badge"]').should('contain', 'Needs Changes')
    })

    it('should show publish option for approved clips', () => {
      // Approve clip first
      cy.get('[data-testid="approve-btn"]').click()
      
      // Should show publish button
      cy.get('[data-testid="publish-btn"]').should('be.visible')
      cy.get('[data-testid="publish-btn"]').should('contain', 'Publish')
    })
  })

  describe('Comments and Feedback', () => {
    beforeEach(() => {
      cy.get('[data-testid="review-item"]').first().click()
    })

    it('should display existing comments', () => {
      cy.get('[data-testid="comments-section"]').should('be.visible')
      cy.contains('Comments').should('be.visible')
      
      // Should show existing comments from sample data
      cy.get('[data-testid="comment"]').should('exist')
      cy.get('[data-testid="comment"]').first().within(() => {
        cy.contains('AI Analyzer').should('be.visible')
        cy.contains('Strong hook detected').should('be.visible')
        cy.get('[data-testid="comment-timestamp"]').should('be.visible')
      })
    })

    it('should allow adding new comments', () => {
      const commentText = 'Great hook, but consider adjusting the pacing in the middle section'
      
      cy.get('[data-testid="comment-input"]').type(commentText)
      cy.get('[data-testid="add-comment-btn"]').click()
      
      // Should add new comment
      cy.get('[data-testid="comment"]').should('contain', commentText)
    })

    it('should support different comment types', () => {
      cy.get('[data-testid="comment-type-note"]').click()
      cy.get('[data-testid="comment-input"]').type('General feedback note')
      cy.get('[data-testid="add-comment-btn"]').click()
      
      // Should categorize comment
      cy.get('[data-testid="comment"]').last().should('have.attr', 'data-type', 'note')
    })

    it('should allow flagging issues', () => {
      cy.get('[data-testid="flag-issue-btn"]').click()
      
      // Should show flag options
      cy.get('[data-testid="flag-dialog"]').should('be.visible')
      cy.get('[data-testid="flag-reason"]').select('audio_quality')
      cy.get('[data-testid="flag-description"]').type('Background noise at 1:23')
      cy.get('[data-testid="submit-flag"]').click()
      
      // Should add flagged issue
      cy.get('[data-testid="issue-flag"]').should('be.visible')
    })
  })

  describe('Status Filtering', () => {
    it('should filter reviews by status', () => {
      // Filter by pending
      cy.get('[data-testid="status-filter"]').select('pending')
      
      cy.get('[data-testid="review-item"]').each(($item) => {
        cy.wrap($item).within(() => {
          cy.get('[data-testid="review-status-badge"]').should('contain', 'Pending')
        })
      })
    })

    it('should filter by approved status', () => {
      cy.get('[data-testid="status-filter"]').select('approved')
      
      cy.get('[data-testid="review-item"]').each(($item) => {
        cy.wrap($item).within(() => {
          cy.get('[data-testid="review-status-badge"]').should('contain', 'Approved')
        })
      })
    })

    it('should show all statuses when set to all', () => {
      cy.get('[data-testid="status-filter"]').select('all')
      
      // Should show items with different statuses
      cy.get('[data-testid="review-item"]').should('have.length.greaterThan', 1)
    })
  })

  describe('Review Statistics', () => {
    it('should display accurate statistics', () => {
      // Check that stats reflect actual queue state
      cy.get('[data-testid="pending-reviews-count"]').invoke('text').then((pendingCount) => {
        cy.get('[data-testid="review-item"] [data-testid="review-status-badge"]:contains("Pending")')
          .should('have.length', parseInt(pendingCount))
      })
    })

    it('should update statistics after actions', () => {
      // Get initial pending count
      cy.get('[data-testid="pending-reviews-count"]').invoke('text').then((initialCount) => {
        // Approve an item
        cy.get('[data-testid="review-item"]').first().click()
        cy.get('[data-testid="approve-btn"]').click()
        
        // Stats should update
        cy.get('[data-testid="pending-reviews-count"]').should('not.contain', initialCount)
        cy.get('[data-testid="approved-reviews-count"]').should('not.contain', '0')
      })
    })
  })

  describe('Bulk Actions', () => {
    it('should allow bulk approval of selected items', () => {
      // Select multiple items
      cy.get('[data-testid="review-item"]').each(($item, index) => {
        if (index < 2) {
          cy.wrap($item).find('[data-testid="select-checkbox"]').click()
        }
      })
      
      // Bulk approve
      cy.get('[data-testid="bulk-approve-btn"]').click()
      cy.get('[data-testid="confirm-bulk-approve"]').click()
      
      // Should approve all selected items
      cy.get('[data-testid="selected-item"]').each(($item) => {
        cy.wrap($item).within(() => {
          cy.get('[data-testid="review-status-badge"]').should('contain', 'Approved')
        })
      })
    })

    it('should allow bulk rejection with reason', () => {
      // Select items
      cy.get('[data-testid="review-item"]').first().find('[data-testid="select-checkbox"]').click()
      
      // Bulk reject
      cy.get('[data-testid="bulk-reject-btn"]').click()
      cy.get('[data-testid="bulk-rejection-reason"]').type('Batch quality issues')
      cy.get('[data-testid="confirm-bulk-reject"]').click()
      
      // Should reject selected items
      cy.get('[data-testid="selected-item"]').within(() => {
        cy.get('[data-testid="review-status-badge"]').should('contain', 'Rejected')
      })
    })
  })

  describe('Review Assignment', () => {
    it('should display current assignees', () => {
      cy.get('[data-testid="review-item"]').each(($item) => {
        cy.wrap($item).within(() => {
          cy.get('[data-testid="assignee"]').should('be.visible')
          cy.get('[data-testid="assignee"]').should('not.be.empty')
        })
      })
    })

    it('should allow reassigning reviews', () => {
      cy.get('[data-testid="review-item"]').first().within(() => {
        cy.get('[data-testid="reassign-btn"]').click()
      })
      
      // Should show assignee selector
      cy.get('[data-testid="assignee-selector"]').should('be.visible')
      cy.get('[data-testid="assignee-option"]').first().click()
      cy.get('[data-testid="confirm-reassign"]').click()
      
      // Should update assignee
      cy.get('[data-testid="review-item"]').first().within(() => {
        cy.get('[data-testid="assignee"]').should('contain', 'New Assignee')
      })
    })
  })

  describe('Time Tracking', () => {
    it('should display accurate timestamps', () => {
      cy.get('[data-testid="review-item"]').first().within(() => {
        // Should show relative time
        cy.get('[data-testid="submitted-time"]').should('match', /\d+[mh] ago/)
        
        // Should show review time for completed items
        cy.get('[data-testid="reviewed-time"]').then(($el) => {
          if ($el.length > 0) {
            cy.wrap($el).should('match', /\d+[mh] ago/)
          }
        })
      })
    })

    it('should calculate review turnaround time', () => {
      // Check completed reviews
      cy.get('[data-testid="review-item"]:contains("Approved")').first().within(() => {
        cy.get('[data-testid="turnaround-time"]').should('be.visible')
        cy.get('[data-testid="turnaround-time"]').should('match', /\d+[mh] \d+m/)
      })
    })
  })

  describe('Responsive Design', () => {
    it('should work on mobile devices', () => {
      cy.viewport('iphone-x')
      
      // Queue should stack vertically
      cy.get('[data-testid="review-layout"]').should('have.class', 'grid-cols-1')
      
      // Preview panel should be accessible
      cy.get('[data-testid="review-item"]').first().click()
      cy.get('[data-testid="review-preview"]').should('be.visible')
    })

    it('should work on tablet devices', () => {
      cy.viewport('ipad-2')
      
      // Should maintain functionality
      cy.get('[data-testid="review-item"]').should('be.visible')
      cy.get('[data-testid="review-stats"]').should('be.visible')
    })
  })

  describe('Accessibility', () => {
    it('should be keyboard navigable', () => {
      // Tab through review items
      cy.get('body').tab()
      cy.focused().should('be.visible')
      
      // Review items should be focusable
      cy.get('[data-testid="review-item"]').first().focus()
      cy.focused().type('{enter}')
      
      // Should select item
      cy.get('[data-testid="review-preview"]').should('be.visible')
    })

    it('should have proper ARIA attributes', () => {
      cy.get('[data-testid="review-item"]').each(($item) => {
        cy.wrap($item).should('have.attr', 'role', 'article')
        cy.wrap($item).should('have.attr', 'aria-label')
      })

      cy.get('[data-testid="approve-btn"]').should('have.attr', 'aria-label')
      cy.get('[data-testid="reject-btn"]').should('have.attr', 'aria-label')
    })

    it('should announce status changes', () => {
      cy.get('[data-testid="review-status-region"]').should('have.attr', 'aria-live', 'polite')
    })

    it('should pass accessibility audit', () => {
      cy.checkAccessibility()
    })
  })

  describe('Error Handling', () => {
    it('should handle approval failures', () => {
      cy.intercept('POST', '**/api/reviews/*/approve', { statusCode: 500 }).as('approveError')
      
      cy.get('[data-testid="review-item"]').first().click()
      cy.get('[data-testid="approve-btn"]').click()
      
      cy.wait('@approveError')
      
      // Should show error message
      cy.contains('Failed to approve clip').should('be.visible')
      cy.get('[data-testid="retry-approve-btn"]').should('be.visible')
    })

    it('should handle comment posting failures', () => {
      cy.intercept('POST', '**/api/reviews/*/comments', { statusCode: 500 }).as('commentError')
      
      cy.get('[data-testid="review-item"]').first().click()
      cy.get('[data-testid="comment-input"]').type('Test comment')
      cy.get('[data-testid="add-comment-btn"]').click()
      
      cy.wait('@commentError')
      
      // Should show error and retain comment text
      cy.contains('Failed to post comment').should('be.visible')
      cy.get('[data-testid="comment-input"]').should('have.value', 'Test comment')
    })

    it('should handle queue loading failures', () => {
      cy.intercept('GET', '**/api/reviews', { statusCode: 500 }).as('queueError')
      
      cy.visit('/review')
      cy.wait('@queueError')
      
      // Should show error state
      cy.contains('Failed to load review queue').should('be.visible')
      cy.get('[data-testid="retry-queue-btn"]').should('be.visible')
    })
  })

  describe('Performance', () => {
    it('should load review queue efficiently', () => {
      cy.window().its('performance').invoke('now').then((startTime) => {
        cy.get('[data-testid="review-item"]').should('exist')
        cy.window().its('performance').invoke('now').then((endTime) => {
          expect(endTime - startTime).to.be.lessThan(2000)
        })
      })
    })

    it('should handle large review queues', () => {
      // Mock large queue
      const manyReviews = Array.from({ length: 50 }, (_, i) => ({
        id: `review_${i}`,
        title: `Clip ${i}`,
        status: i < 10 ? 'pending' : i < 30 ? 'approved' : 'completed'
      }))

      cy.intercept('GET', '**/api/reviews', { body: { reviews: manyReviews } }).as('manyReviews')
      
      cy.visit('/review')
      cy.wait('@manyReviews')
      
      // Should handle pagination or virtualization
      cy.get('[data-testid="review-item"]').should('have.length.lessThan', 30) // Paginated
    })
  })

  describe('Data Accuracy', () => {
    it('should display accurate review data from samples', () => {
      // Check first review item matches sample data
      cy.get('[data-testid="review-item"]').first().within(() => {
        cy.contains('The Biggest Lie About Breaking into Tech').should('be.visible')
        cy.contains('94%').should('be.visible') // Score from sample
        cy.contains('Sarah Chen').should('be.visible') // Assignee
        cy.get('[data-testid="priority-badge"]').should('contain', 'high')
      })
    })

    it('should show realistic review metrics', () => {
      // Check that stats are reasonable
      cy.get('[data-testid="avg-score-stat"]').invoke('text').then((avgScore) => {
        const score = parseInt(avgScore)
        expect(score).to.be.within(70, 100)
      })
    })
  })
})