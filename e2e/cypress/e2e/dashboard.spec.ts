describe('Dashboard', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.waitForPageLoad()
  })

  describe('Dashboard Overview', () => {
    it('should display dashboard with all KPI cards', () => {
      // Verify page title and header
      cy.contains('h1', 'Dashboard').should('be.visible')
      cy.get('[data-testid="live-indicator"]').should('contain', 'Live')
      cy.contains('Your AI-powered video repurposing studio is running smoothly').should('be.visible')

      // Verify KPI cards are present
      cy.get('[data-testid="kpi-card"]').should('have.length', 4)
      
      // Check Clips Generated card
      cy.get('[data-testid="kpi-clips-generated"]').within(() => {
        cy.get('[data-icon="video"]').should('be.visible')
        cy.contains('Clips Generated').should('be.visible')
        cy.get('[data-testid="clips-today-count"]').should('be.visible')
        cy.contains('today').should('be.visible')
        cy.contains('this month').should('be.visible')
      })

      // Check Watch Time card  
      cy.get('[data-testid="kpi-watch-time"]').within(() => {
        cy.get('[data-icon="eye"]').should('be.visible')
        cy.contains('Avg Watch Time').should('be.visible')
        cy.get('[data-testid="watch-time-progress"]').should('be.visible')
      })

      // Check AI Accuracy card
      cy.get('[data-testid="kpi-ai-accuracy"]').within(() => {
        cy.get('[data-icon="brain"]').should('be.visible')
        cy.contains('AI Accuracy').should('be.visible')
        cy.contains('%').should('be.visible')
        cy.contains('clips/hour').should('be.visible')
      })

      // Check Render Queue card
      cy.get('[data-testid="kpi-render-queue"]').within(() => {
        cy.get('[data-icon="cpu"]').should('be.visible')
        cy.contains('Render Queue').should('be.visible')
        cy.contains('jobs').should('be.visible')
      })
    })

    it('should display recent projects section', () => {
      cy.contains('h2', 'Recent Projects').should('be.visible')
      cy.get('[data-testid="recent-project"]').should('have.length.greaterThan', 0)

      // Check first project (YouTube live stream)
      cy.get('[data-testid="recent-project"]').first().within(() => {
        cy.get('[data-icon="youtube"]').should('be.visible') // YouTube icon for URL projects
        cy.contains('Live Q&A: Breaking into Tech').should('be.visible')
        cy.get('[data-testid="project-status"]').should('be.visible')
        cy.contains('clips').should('be.visible')
        cy.contains('views').should('be.visible')
        cy.contains('%').should('be.visible') // engagement rate
      })
    })

    it('should display render queue section', () => {
      cy.contains('h2', 'Active Renders').should('be.visible')
      cy.get('[data-testid="render-item"]').should('exist')

      // Check render queue item
      cy.get('[data-testid="render-item"]').first().within(() => {
        cy.contains('LinkedIn Profile Optimization').should('be.visible')
        cy.get('[data-testid="render-progress"]').should('be.visible')
        cy.contains('min').should('be.visible') // ETA
      })
    })

    it('should update real-time data', () => {
      // Check that time updates
      cy.get('[data-testid="current-time"]').invoke('text').then((initialTime) => {
        cy.wait(2000)
        cy.get('[data-testid="current-time"]').should('not.contain', initialTime)
      })

      // Check render progress updates (if any active renders)
      cy.get('[data-testid="render-progress"]').then(($progress) => {
        if ($progress.length > 0) {
          const initialProgress = $progress.first().attr('aria-valuenow')
          cy.wait(3000)
          cy.get('[data-testid="render-progress"]').first().should(($el) => {
            const currentProgress = $el.attr('aria-valuenow')
            expect(currentProgress).to.not.equal(initialProgress)
          })
        }
      })
    })
  })

  describe('Navigation', () => {
    it('should navigate to upload page', () => {
      cy.get('[data-testid="quick-upload-btn"]').click()
      cy.url().should('include', '/upload')
    })

    it('should navigate to highlights page', () => {
      cy.get('[data-testid="quick-highlights-btn"]').click()
      cy.url().should('include', '/highlights')
    })

    it('should navigate to project details', () => {
      cy.get('[data-testid="recent-project"]').first().click()
      cy.url().should('include', '/project/')
    })
  })

  describe('Responsive Design', () => {
    it('should adapt to mobile viewport', () => {
      cy.viewport('iphone-x')
      
      // KPI cards should stack vertically
      cy.get('[data-testid="kpi-grid"]').should('have.class', 'grid-cols-1')
      
      // Header should be responsive
      cy.get('h1').should('have.class', 'text-4xl')
    })

    it('should adapt to tablet viewport', () => {
      cy.viewport('ipad-2')
      
      // KPI cards should show 2x2 grid
      cy.get('[data-testid="kpi-grid"]').should('have.class', 'sm:grid-cols-2')
    })
  })

  describe('Performance', () => {
    it('should load dashboard within performance budget', () => {
      cy.window().its('performance').invoke('now').then((startTime) => {
        cy.get('[data-testid="kpi-card"]').should('have.length', 4)
        cy.window().its('performance').invoke('now').then((endTime) => {
          expect(endTime - startTime).to.be.lessThan(2000) // Should load within 2 seconds
        })
      })
    })

    it('should not have memory leaks', () => {
      // Navigate away and back to check for memory leaks
      cy.visit('/upload')
      cy.visit('/')
      
      cy.window().then((win) => {
        if (win.performance.memory) {
          expect(win.performance.memory.usedJSHeapSize).to.be.lessThan(50000000) // Less than 50MB
        }
      })
    })
  })

  describe('Accessibility', () => {
    it('should be fully accessible', () => {
      cy.checkAccessibility()
    })

    it('should support keyboard navigation', () => {
      cy.get('body').tab()
      cy.focused().should('be.visible')
      
      // Should be able to navigate through interactive elements
      cy.focused().tab()
      cy.focused().should('have.attr', 'tabindex').and('not.equal', '-1')
    })

    it('should have proper ARIA labels', () => {
      cy.get('[data-testid="kpi-card"]').each(($card) => {
        cy.wrap($card).should('have.attr', 'role', 'region')
        cy.wrap($card).should('have.attr', 'aria-label')
      })
    })

    it('should announce dynamic updates', () => {
      cy.get('[data-testid="render-progress"]').should('have.attr', 'aria-live', 'polite')
    })
  })

  describe('Data Accuracy', () => {
    it('should display correct YouTube video data', () => {
      // Check that YouTube video data is properly integrated
      cy.get('[data-testid="recent-project"]').first().within(() => {
        cy.get('[data-icon="youtube"]').should('be.visible')
        cy.contains('Live Q&A: Breaking into Tech').should('be.visible')
        cy.contains('1h 4m').should('be.visible') // Duration from sample data
      })
    })

    it('should show realistic performance metrics', () => {
      cy.get('[data-testid="kpi-clips-generated"]').within(() => {
        cy.get('[data-testid="clips-today-count"]').invoke('text').then((count) => {
          expect(parseInt(count)).to.be.greaterThan(0)
        })
      })

      cy.get('[data-testid="kpi-ai-accuracy"]').within(() => {
        cy.contains('%').parent().invoke('text').then((accuracy) => {
          const percentage = parseInt(accuracy)
          expect(percentage).to.be.within(80, 100)
        })
      })
    })
  })

  describe('Error Handling', () => {
    it('should handle API failures gracefully', () => {
      // Mock API failure for dashboard data
      cy.intercept('GET', '**/api/dashboard/stats', { statusCode: 500 }).as('dashboardError')
      
      cy.visit('/')
      cy.wait('@dashboardError')
      
      // Should show fallback state
      cy.contains('Unable to load dashboard data').should('be.visible')
      cy.get('[data-testid="retry-button"]').should('be.visible')
    })

    it('should handle partial data loading', () => {
      // Mock partial API response
      cy.intercept('GET', '**/api/dashboard/stats', {
        kpis: null,
        projects: [],
        renders: []
      }).as('partialData')
      
      cy.visit('/')
      cy.wait('@partialData')
      
      // Should show skeleton loading states
      cy.get('[data-testid="kpi-skeleton"]').should('be.visible')
    })
  })
})