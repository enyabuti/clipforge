describe('Brand Kit Management', () => {
  beforeEach(() => {
    cy.visit('/brand-kit')
    cy.waitForPageLoad()
  })

  describe('Brand Kit Overview', () => {
    it('should display brand kit management interface', () => {
      // Verify page header
      cy.contains('h1', 'Brand Kit').should('be.visible')
      cy.get('[data-testid="design-system-indicator"]').should('contain', 'Design System')
      cy.contains('Maintain consistent visual identity').should('be.visible')

      // Should show existing brand kits
      cy.get('[data-testid="brand-kit-card"]').should('have.length.greaterThan', 0)
      
      // Check TechCareer Coach kit (from sample data)
      cy.get('[data-testid="brand-kit-card"]').first().within(() => {
        cy.contains('TechCareer Coach').should('be.visible')
        cy.get('[data-testid="active-badge"]').should('contain', 'Active')
        cy.get('[data-testid="color-preview"]').should('have.length', 3) // Primary, secondary, accent
        cy.contains('templates').should('be.visible')
        cy.contains('Inter Bold').should('be.visible')
      })
    })

    it('should show create new kit button', () => {
      cy.get('[data-testid="create-kit-btn"]').should('be.visible')
      cy.get('[data-testid="create-kit-btn"]').should('contain', 'Create New Kit')
    })
  })

  describe('Brand Kit Selection', () => {
    it('should select different brand kits', () => {
      // Select first kit
      cy.get('[data-testid="brand-kit-card"]').first().click()
      cy.get('[data-testid="brand-kit-card"]').first().should('have.class', 'ring-2')
      
      // Editor should update
      cy.get('[data-testid="kit-editor"]').should('be.visible')
    })

    it('should display kit details in editor', () => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
      
      cy.get('[data-testid="kit-editor"]').within(() => {
        // Logo section
        cy.get('[data-testid="logo-upload"]').should('be.visible')
        cy.contains('Upload Logo').should('be.visible')
        
        // Color palette
        cy.contains('Color Palette').should('be.visible')
        cy.get('[data-testid="primary-color"]').should('be.visible')
        cy.get('[data-testid="secondary-color"]').should('be.visible')
        cy.get('[data-testid="accent-color"]').should('be.visible')
        
        // Typography
        cy.contains('Typography').should('be.visible')
        cy.get('[data-testid="heading-font"]').should('be.visible')
        cy.get('[data-testid="body-font"]').should('be.visible')
      })
    })
  })

  describe('Color Customization', () => {
    beforeEach(() => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
    })

    it('should allow color picker interaction', () => {
      // Click primary color swatch
      cy.get('[data-testid="primary-color-swatch"]').click()
      
      // Color input should be available
      cy.get('[data-testid="primary-color-input"]').should('exist')
    })

    it('should update color values', () => {
      const newColor = '#FF5733'
      
      // Change primary color
      cy.get('[data-testid="primary-color-input"]').clear().type(newColor)
      
      // Verify color code display
      cy.get('[data-testid="primary-color-code"]').should('contain', newColor)
      
      // Preview should update
      cy.get('[data-testid="live-preview"]').should('exist')
    })

    it('should copy color codes to clipboard', () => {
      cy.get('[data-testid="primary-color-copy"]').click()
      
      // Should show success feedback
      cy.get('[data-icon="check"]').should('be.visible')
    })
  })

  describe('Typography Settings', () => {
    beforeEach(() => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
    })

    it('should change heading font', () => {
      cy.get('[data-testid="heading-font-select"]').select('Poppins Bold')
      
      // Preview should update
      cy.get('[data-testid="preview-heading"]').should('have.css', 'font-family')
      
      // Save button should be enabled
      cy.get('[data-testid="save-changes-btn"]').should('not.be.disabled')
    })

    it('should change body font', () => {
      cy.get('[data-testid="body-font-select"]').select('Roboto Regular')
      
      // Preview should update
      cy.get('[data-testid="preview-body"]').should('have.css', 'font-family')
    })
  })

  describe('Live Preview', () => {
    beforeEach(() => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
    })

    it('should show live preview of changes', () => {
      cy.get('[data-testid="live-preview"]').should('be.visible')
      
      // Should show sample clip preview
      cy.get('[data-testid="preview-clip"]').within(() => {
        cy.contains('How I Increased My Salary by $25K').should('be.visible')
        cy.contains('The negotiation script that changed everything').should('be.visible')
        cy.contains('Watch the Full Strategy →').should('be.visible')
      })
    })

    it('should toggle between light and dark preview', () => {
      cy.get('[data-testid="preview-light-btn"]').click()
      cy.get('[data-testid="preview-clip"]').should('have.class', 'bg-white')
      
      cy.get('[data-testid="preview-dark-btn"]').click()
      cy.get('[data-testid="preview-clip"]').should('have.class', 'bg-gray-900')
    })

    it('should update preview when colors change', () => {
      const newColor = '#FF5733'
      
      cy.get('[data-testid="primary-color-input"]').clear().type(newColor)
      
      // Preview elements should reflect new color
      cy.get('[data-testid="preview-clip"]').within(() => {
        cy.get('[data-testid="preview-icon"]').should('have.css', 'background-color')
      })
    })
  })

  describe('Template Gallery', () => {
    beforeEach(() => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
    })

    it('should display template gallery', () => {
      cy.get('[data-testid="template-gallery"]').should('be.visible')
      
      // Should show template types
      const templateTypes = ['Insight Hook', 'Story Opener', 'Question Hook', 'Tip Reveal']
      
      templateTypes.forEach((template) => {
        cy.contains(template).should('be.visible')
      })
    })

    it('should allow template export', () => {
      cy.get('[data-testid="export-templates-btn"]').should('be.visible')
      cy.get('[data-testid="export-templates-btn"]').click()
      
      // Should trigger download or show export options
      cy.contains('Export').should('be.visible')
    })
  })

  describe('Brand Kit Actions', () => {
    beforeEach(() => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
    })

    it('should save brand kit changes', () => {
      // Make a change
      cy.get('[data-testid="primary-color-input"]').clear().type('#FF5733')
      
      // Save changes
      cy.get('[data-testid="save-changes-btn"]').click()
      
      // Should show success feedback
      cy.contains('Brand kit saved').should('be.visible')
    })

    it('should reset changes', () => {
      // Make a change
      cy.get('[data-testid="primary-color-input"]').clear().type('#FF5733')
      
      // Reset
      cy.get('[data-testid="reset-btn"]').click()
      
      // Should revert to original value
      cy.get('[data-testid="primary-color-input"]').should('not.have.value', '#FF5733')
    })
  })

  describe('Create New Brand Kit', () => {
    it('should open create kit dialog', () => {
      cy.get('[data-testid="create-kit-btn"]').click()
      
      // Should show creation form
      cy.get('[data-testid="create-kit-dialog"]').should('be.visible')
      cy.get('[data-testid="kit-name-input"]').should('be.visible')
    })

    it('should create new kit with custom settings', () => {
      cy.get('[data-testid="create-kit-btn"]').click()
      
      // Fill form
      cy.get('[data-testid="kit-name-input"]').type('New Tech Brand')
      cy.get('[data-testid="new-primary-color"]').clear().type('#007ACC')
      cy.get('[data-testid="new-heading-font"]').select('Montserrat Bold')
      
      // Create kit
      cy.get('[data-testid="create-kit-confirm"]').click()
      
      // Should add new kit to list
      cy.contains('New Tech Brand').should('be.visible')
    })
  })

  describe('Brand Consistency Check', () => {
    beforeEach(() => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
    })

    it('should show brand consistency indicator', () => {
      cy.get('[data-testid="consistency-check"]').should('be.visible')
      cy.contains('Brand consistency maintained').should('be.visible')
      cy.contains('Colors, fonts, and spacing match').should('be.visible')
    })

    it('should warn about accessibility issues', () => {
      // Set colors with poor contrast
      cy.get('[data-testid="primary-color-input"]').clear().type('#FFFF00')
      cy.get('[data-testid="secondary-color-input"]').clear().type('#FFFFFF')
      
      // Should show warning
      cy.contains('Contrast ratio may not meet accessibility standards').should('be.visible')
    })
  })

  describe('Responsive Design', () => {
    it('should work on mobile devices', () => {
      cy.viewport('iphone-x')
      
      // Brand kit cards should stack
      cy.get('[data-testid="kit-grid"]').should('have.class', 'grid-cols-1')
      
      // Editor should be scrollable
      cy.get('[data-testid="kit-editor"]').should('be.visible')
    })

    it('should work on tablet devices', () => {
      cy.viewport('ipad-2')
      
      // Should maintain usability
      cy.get('[data-testid="brand-kit-card"]').should('be.visible')
      cy.get('[data-testid="live-preview"]').should('be.visible')
    })
  })

  describe('Accessibility', () => {
    it('should be keyboard navigable', () => {
      // Tab through interactive elements
      cy.get('body').tab()
      cy.focused().should('be.visible')
      
      // Brand kit cards should be focusable
      cy.get('[data-testid="brand-kit-card"]').first().focus()
      cy.focused().type('{enter}')
      cy.get('[data-testid="kit-editor"]').should('be.visible')
    })

    it('should have proper ARIA labels', () => {
      cy.get('[data-testid="brand-kit-card"]').each(($card) => {
        cy.wrap($card).should('have.attr', 'role', 'button')
        cy.wrap($card).should('have.attr', 'aria-label')
      })

      cy.get('[data-testid="primary-color-input"]').should('have.attr', 'aria-label')
    })

    it('should pass accessibility audit', () => {
      cy.checkAccessibility()
    })
  })

  describe('Data Persistence', () => {
    it('should persist changes across page reloads', () => {
      cy.get('[data-testid="brand-kit-card"]').first().click()
      
      const newColor = '#FF5733'
      cy.get('[data-testid="primary-color-input"]').clear().type(newColor)
      cy.get('[data-testid="save-changes-btn"]').click()
      
      // Reload page
      cy.reload()
      
      // Changes should persist
      cy.get('[data-testid="brand-kit-card"]').first().click()
      cy.get('[data-testid="primary-color-input"]').should('have.value', newColor)
    })
  })

  describe('Error Handling', () => {
    it('should handle save failures', () => {
      cy.intercept('PUT', '**/api/brand-kits/*', { statusCode: 500 }).as('saveError')
      
      cy.get('[data-testid="brand-kit-card"]').first().click()
      cy.get('[data-testid="primary-color-input"]').clear().type('#FF5733')
      cy.get('[data-testid="save-changes-btn"]').click()
      
      cy.wait('@saveError')
      
      // Should show error message
      cy.contains('Failed to save brand kit').should('be.visible')
      cy.get('[data-testid="retry-save-btn"]').should('be.visible')
    })

    it('should handle template loading failures', () => {
      cy.intercept('GET', '**/api/brand-kits/templates', { statusCode: 500 }).as('templatesError')
      
      cy.visit('/brand-kit')
      cy.wait('@templatesError')
      
      // Should show fallback message
      cy.contains('Failed to load templates').should('be.visible')
    })
  })
})