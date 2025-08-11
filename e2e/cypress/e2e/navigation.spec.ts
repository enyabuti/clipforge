describe('Navigation & Integration', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  describe('Navigation Bar', () => {
    it('should display navigation with all pages', () => {
      // Check navigation is visible
      cy.get('[data-testid="navigation"]').should('be.visible')
      cy.contains('ClipForge').should('be.visible')
      cy.contains('AI Video Studio').should('be.visible')

      // Check all navigation items
      const navItems = [
        'Dashboard',
        'Upload', 
        'Highlights',
        'Brand Kit',
        'Renders',
        'Thumbnails',
        'Review',
        'Scheduling',
        'Settings'
      ]

      navItems.forEach((item) => {
        cy.get('[data-testid="nav-item"]').should('contain', item)
      })
    })

    it('should highlight active page', () => {
      // Dashboard should be active initially
      cy.get('[data-testid="nav-dashboard"]').should('have.class', 'bg-primary/10')
      
      // Navigate to upload
      cy.get('[data-testid="nav-upload"]').click()
      cy.url().should('include', '/upload')
      cy.get('[data-testid="nav-upload"]').should('have.class', 'bg-primary/10')
      cy.get('[data-testid="nav-dashboard"]').should('not.have.class', 'bg-primary/10')
    })

    it('should work on mobile devices', () => {
      cy.viewport('iphone-x')
      
      // Mobile menu should be visible
      cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible')
      cy.get('[data-testid="mobile-menu-toggle"]').click()
      
      // Navigation items should be visible in mobile menu
      cy.get('[data-testid="mobile-nav"]').should('be.visible')
      cy.get('[data-testid="mobile-nav"]').should('contain', 'Dashboard')
    })
  })

  describe('Page Navigation Flow', () => {
    it('should navigate through complete workflow', () => {
      // Start from dashboard
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('Dashboard').should('be.visible')

      // Go to upload
      cy.get('[data-testid="nav-upload"]').click()
      cy.url().should('include', '/upload')
      cy.contains('Upload & Ingest').should('be.visible')

      // Go to highlights
      cy.get('[data-testid="nav-highlights"]').click()
      cy.url().should('include', '/highlights')
      cy.contains('Highlights').should('be.visible')

      // Go to brand kit
      cy.get('[data-testid="nav-brand-kit"]').click()
      cy.url().should('include', '/brand-kit')
      cy.contains('Brand Kit').should('be.visible')

      // Go to renders
      cy.get('[data-testid="nav-renders"]').click()
      cy.url().should('include', '/renders')
      cy.contains('Render Queue').should('be.visible')

      // Go to thumbnails
      cy.get('[data-testid="nav-thumbnails"]').click()
      cy.url().should('include', '/thumbnails')
      cy.contains('Thumbnails').should('be.visible')

      // Go to review
      cy.get('[data-testid="nav-review"]').click()
      cy.url().should('include', '/review')
      cy.contains('Review & Approval').should('be.visible')
    })

    it('should preserve state between pages', () => {
      // Make a change on dashboard (e.g., note current time)
      cy.get('[data-testid="current-time"]').invoke('text').then((dashboardTime) => {
        // Navigate away and back
        cy.get('[data-testid="nav-upload"]').click()
        cy.get('[data-testid="nav-dashboard"]').click()
        
        // Time should have updated (showing state is live)
        cy.get('[data-testid="current-time"]').should('not.contain', dashboardTime)
      })
    })
  })

  describe('Quick Actions from Dashboard', () => {
    it('should navigate to upload from quick actions', () => {
      cy.get('[data-testid="quick-upload-btn"]').click()
      cy.url().should('include', '/upload')
      cy.contains('Upload & Ingest').should('be.visible')
    })

    it('should navigate to highlights from recent projects', () => {
      cy.get('[data-testid="recent-project"]').first().click()
      
      // Should navigate to highlights with project context
      cy.url().should('match', /\/(highlights|project)/)
    })

    it('should navigate to renders from render queue', () => {
      cy.get('[data-testid="render-item"]').first().click()
      cy.url().should('include', '/renders')
    })
  })

  describe('Breadcrumb Navigation', () => {
    it('should show breadcrumbs on deeper pages', () => {
      // Navigate to a specific clip's highlights
      cy.visit('/highlights')
      
      // If breadcrumbs are implemented
      cy.get('[data-testid="breadcrumb"]').then(($breadcrumb) => {
        if ($breadcrumb.length > 0) {
          cy.wrap($breadcrumb).should('contain', 'Dashboard')
          cy.wrap($breadcrumb).should('contain', 'Highlights')
        }
      })
    })

    it('should allow navigation via breadcrumbs', () => {
      cy.visit('/highlights')
      
      cy.get('[data-testid="breadcrumb-dashboard"]').then(($link) => {
        if ($link.length > 0) {
          cy.wrap($link).click()
          cy.url().should('eq', Cypress.config().baseUrl + '/')
        }
      })
    })
  })

  describe('URL Routing', () => {
    it('should handle direct URL navigation', () => {
      // Test direct navigation to each page
      const pages = [
        { path: '/upload', title: 'Upload & Ingest' },
        { path: '/highlights', title: 'Highlights' },
        { path: '/brand-kit', title: 'Brand Kit' },
        { path: '/renders', title: 'Render Queue' },
        { path: '/thumbnails', title: 'Thumbnails' },
        { path: '/review', title: 'Review & Approval' }
      ]

      pages.forEach((page) => {
        cy.visit(page.path)
        cy.contains(page.title).should('be.visible')
        cy.url().should('include', page.path)
      })
    })

    it('should handle invalid routes', () => {
      cy.visit('/invalid-page', { failOnStatusCode: false })
      
      // Should show 404 or redirect to dashboard
      cy.url().should('match', /\/(404|$)/)
    })

    it('should handle browser back/forward', () => {
      // Navigate through pages
      cy.visit('/upload')
      cy.visit('/highlights')
      
      // Use browser back
      cy.go('back')
      cy.url().should('include', '/upload')
      cy.contains('Upload & Ingest').should('be.visible')
      
      // Use browser forward
      cy.go('forward')
      cy.url().should('include', '/highlights')
      cy.contains('Highlights').should('be.visible')
    })
  })

  describe('Search Functionality', () => {
    it('should provide global search if implemented', () => {
      cy.get('[data-testid="global-search"]').then(($search) => {
        if ($search.length > 0) {
          cy.wrap($search).type('salary negotiation')
          cy.get('[data-testid="search-results"]').should('be.visible')
          cy.get('[data-testid="search-result"]').should('contain', 'salary')
        }
      })
    })
  })

  describe('Keyboard Navigation', () => {
    it('should support keyboard navigation through nav items', () => {
      // Tab to navigation
      cy.get('body').tab()
      
      // Navigate through nav items with arrows
      cy.focused().type('{downarrow}')
      cy.focused().should('contain', 'Upload')
      
      cy.focused().type('{downarrow}')
      cy.focused().should('contain', 'Highlights')
      
      // Enter to navigate
      cy.focused().type('{enter}')
      cy.url().should('include', '/highlights')
    })

    it('should support skip links', () => {
      cy.get('[data-testid="skip-to-content"]').then(($skip) => {
        if ($skip.length > 0) {
          cy.wrap($skip).focus().click()
          cy.focused().should('have.attr', 'id', 'main-content')
        }
      })
    })
  })

  describe('Loading States', () => {
    it('should show loading states during navigation', () => {
      // Mock slow page load
      cy.intercept('GET', '**/highlights**', (req) => {
        req.reply((res) => {
          res.delay(1000).send(res.body)
        })
      }).as('slowLoad')
      
      cy.get('[data-testid="nav-highlights"]').click()
      
      // Should show loading indicator
      cy.get('[data-testid="page-loading"]').should('be.visible')
      
      cy.wait('@slowLoad')
      cy.get('[data-testid="page-loading"]').should('not.exist')
    })
  })

  describe('Page Transitions', () => {
    it('should have smooth page transitions', () => {
      // Check for transition classes or animations
      cy.get('[data-testid="nav-upload"]').click()
      
      // Page content should have transition classes
      cy.get('[data-testid="page-content"]').should('have.class', /transition|animate/)
    })
  })

  describe('Context Preservation', () => {
    it('should maintain clip context across workflow pages', () => {
      // Select a clip on highlights page
      cy.visit('/highlights')
      cy.get('[data-testid="moment-card"]').first().click()
      
      // Navigate to thumbnails
      cy.get('[data-testid="nav-thumbnails"]').click()
      
      // Should remember selected clip
      cy.get('[data-testid="clip-card"]').first().should('have.class', 'ring-2')
    })

    it('should preserve brand kit selection', () => {
      // Select brand kit
      cy.visit('/brand-kit')
      cy.get('[data-testid="brand-kit-card"]').first().click()
      
      // Navigate away and back
      cy.get('[data-testid="nav-dashboard"]').click()
      cy.get('[data-testid="nav-brand-kit"]').click()
      
      // Selection should be preserved
      cy.get('[data-testid="brand-kit-card"]').first().should('have.class', 'ring-2')
    })
  })

  describe('Integration Between Pages', () => {
    it('should maintain data consistency across pages', () => {
      // Check that clip data is consistent between highlights and thumbnails
      cy.visit('/highlights')
      cy.get('[data-testid="moment-card"]').first().within(() => {
        cy.get('[data-testid="moment-title"]').invoke('text').then((title) => {
          // Navigate to thumbnails
          cy.get('[data-testid="nav-thumbnails"]').click()
          
          // Same clip should be available
          cy.get('[data-testid="clip-card"]').should('contain', title)
        })
      })
    })

    it('should update render status across pages', () => {
      // Check render status on dashboard
      cy.get('[data-testid="render-item"]').first().within(() => {
        cy.get('[data-testid="render-progress"]').invoke('attr', 'aria-valuenow').then((progress) => {
          // Navigate to renders page
          cy.get('[data-testid="nav-renders"]').click()
          
          // Progress should be consistent
          cy.get('[data-testid="active-render-item"]').first().within(() => {
            cy.get('[data-testid="render-progress"]').should('have.attr', 'aria-valuenow', progress)
          })
        })
      })
    })
  })

  describe('Mobile Navigation', () => {
    beforeEach(() => {
      cy.viewport('iphone-x')
    })

    it('should show mobile navigation menu', () => {
      cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible')
      cy.get('[data-testid="mobile-menu-toggle"]').click()
      
      cy.get('[data-testid="mobile-nav"]').should('be.visible')
      cy.get('[data-testid="mobile-nav-item"]').should('have.length.greaterThan', 5)
    })

    it('should close mobile menu when navigating', () => {
      cy.get('[data-testid="mobile-menu-toggle"]').click()
      cy.get('[data-testid="mobile-nav"]').should('be.visible')
      
      cy.get('[data-testid="mobile-nav-upload"]').click()
      
      // Should navigate and close menu
      cy.url().should('include', '/upload')
      cy.get('[data-testid="mobile-nav"]').should('not.be.visible')
    })
  })

  describe('Accessibility', () => {
    it('should have accessible navigation structure', () => {
      cy.get('[data-testid="navigation"]').should('have.attr', 'role', 'navigation')
      cy.get('[data-testid="navigation"]').should('have.attr', 'aria-label')
      
      cy.get('[data-testid="nav-item"]').each(($item) => {
        cy.wrap($item).should('have.attr', 'role', 'menuitem')
      })
    })

    it('should announce page changes to screen readers', () => {
      cy.get('[data-testid="page-title"]').should('have.attr', 'aria-live', 'polite')
      
      cy.get('[data-testid="nav-upload"]').click()
      cy.get('[data-testid="page-title"]').should('contain', 'Upload')
    })

    it('should pass navigation accessibility audit', () => {
      cy.checkAccessibility('[data-testid="navigation"]')
    })
  })

  describe('Performance', () => {
    it('should navigate between pages quickly', () => {
      // Measure navigation performance
      cy.window().its('performance').invoke('now').then((startTime) => {
        cy.get('[data-testid="nav-upload"]').click()
        
        cy.contains('Upload & Ingest').should('be.visible')
        cy.window().its('performance').invoke('now').then((endTime) => {
          expect(endTime - startTime).to.be.lessThan(1000) // Less than 1 second
        })
      })
    })

    it('should not cause memory leaks during navigation', () => {
      // Navigate through multiple pages
      const pages = ['upload', 'highlights', 'brand-kit', 'renders', 'thumbnails', 'review']
      
      pages.forEach((page) => {
        cy.get(`[data-testid="nav-${page}"]`).click()
        cy.wait(100)
      })
      
      // Check memory usage is reasonable
      cy.window().then((win) => {
        if (win.performance.memory) {
          expect(win.performance.memory.usedJSHeapSize).to.be.lessThan(100000000) // Less than 100MB
        }
      })
    })
  })
})