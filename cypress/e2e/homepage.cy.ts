describe('Homepage Tests', () => {
  beforeEach(() => {
    // Reset database dan seed data sebelum setiap test
    cy.exec('php artisan migrate:fresh --seed')
  })

  describe('Welcome Page', () => {
    it('should display welcome page correctly', () => {
      cy.visit('/')
      cy.contains('Delicious Food Menu')
      cy.contains('Ayo segera pesan makanan favorit anda')
      cy.get('a').contains('→ Pesan').should('be.visible')
    })

    it('should display navigation menu', () => {
      cy.visit('/')
      cy.contains('WarungVOC') // Logo/brand name
      cy.contains('Home')
      cy.contains('Products')
      cy.contains('Login')
      cy.contains('Register')
    })

    it('should display featured products', () => {
      cy.visit('/')
      cy.contains('Best Foods')
      
      // Should show seeded products
      cy.get('.bg-white.rounded-lg.shadow-md').should('have.length.at.least', 3)
      cy.contains('Nasi Goreng Spesial')
      cy.contains('Sate Ayam Madura')
      cy.contains('Gado-Gado Siram')
    })

    it('should navigate to products page from CTA button', () => {
      cy.visit('/')
      cy.get('a').contains('→ Pesan').click()
      cy.url().should('include', '/products')
      cy.contains('All Products')
    })

    it('should navigate to products page from navigation', () => {
      cy.visit('/')
      cy.get('a').contains('Products').click()
      cy.url().should('include', '/products')
    })

    it('should navigate to login page', () => {
      cy.visit('/')
      cy.get('a').contains('Login').click()
      cy.url().should('include', '/login')
      cy.contains('Login')
    })

    it('should navigate to register page', () => {
      cy.visit('/')
      cy.get('a').contains('Register').click()
      cy.url().should('include', '/register')
      cy.contains('Register')
    })

    it('should return to home from logo click', () => {
      cy.visit('/products')
      cy.get('a').contains('WarungVOC').click()
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })
  })

  describe('Navigation When Authenticated', () => {
    beforeEach(() => {
      // Create and login user
      cy.exec('php artisan tinker --execute="\\App\\Models\\User::create([\'name\' => \'Test User\', \'email\' => \'nav@example.com\', \'password\' => bcrypt(\'password123\'), \'email_verified_at\' => now()]);"')
      cy.visit('/login')
      cy.get('input[name="email"]').type('nav@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('button[type="submit"]').click()
    })

    it('should show authenticated navigation', () => {
      cy.visit('/')
      cy.contains('Hello, Test User')
      cy.get('form').contains('Logout').should('exist')
      cy.get('a').contains('Login').should('not.exist')
      cy.get('a').contains('Register').should('not.exist')
    })

    it('should logout successfully from navigation', () => {
      cy.visit('/')
      cy.get('form').contains('Logout').submit()
      
      // Should show unauthenticated navigation
      cy.contains('Login')
      cy.contains('Register')
      cy.contains('Hello, Test User').should('not.exist')
    })
  })

  describe('Responsive Design', () => {
    it('should display correctly on mobile viewport', () => {
      cy.viewport('iphone-6')
      cy.visit('/')
      
      cy.contains('WarungVOC').should('be.visible')
      cy.contains('Delicious Food Menu').should('be.visible')
      cy.get('a').contains('→ Pesan').should('be.visible')
    })

    it('should display correctly on tablet viewport', () => {
      cy.viewport('ipad-2')
      cy.visit('/')
      
      cy.contains('WarungVOC').should('be.visible')
      cy.contains('Delicious Food Menu').should('be.visible')
      cy.get('.grid').should('exist') // Product grid
    })

    it('should display correctly on desktop viewport', () => {
      cy.viewport(1280, 720)
      cy.visit('/')
      
      cy.contains('WarungVOC').should('be.visible')
      cy.get('.flex.justify-between').should('exist') // Navigation layout
      cy.get('.grid').should('exist') // Product grid
    })
  })

  describe('Error Handling', () => {
    it('should handle non-existent product gracefully', () => {
      cy.request({
        url: '/products/999999',
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.eq(404)
      })
    })

    it('should display empty state when no products exist', () => {
      cy.exec('php artisan migrate:fresh') // No seed
      cy.visit('/')
      
      // Should still show homepage but no products
      cy.contains('Delicious Food Menu')
      cy.contains('Best Foods')
    })
  })

  describe('Performance', () => {
    it('should load homepage within reasonable time', () => {
      cy.visit('/', { timeout: 10000 })
      cy.contains('WarungVOC')
    })

    it('should load all images without 404 errors', () => {
      cy.visit('/')
      
      // Check for any 404 image errors
      cy.get('img').each(($img) => {
        cy.request($img.prop('src')).then((response) => {
          expect(response.status).to.not.eq(404)
        })
      })
    })
  })
})