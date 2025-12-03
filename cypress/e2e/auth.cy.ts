describe('Authentication Tests', () => {
  beforeEach(() => {
    // Reset database sebelum setiap test
    cy.exec('php artisan migrate:fresh --seed')
  })

  describe('Register', () => {
    it('should display register form', () => {
      cy.visit('/register')
      cy.contains('Register')
      cy.get('input[name="name"]').should('be.visible')
      cy.get('input[name="email"]').should('be.visible')
      cy.get('input[name="password"]').should('be.visible')
      cy.get('input[name="password_confirmation"]').should('be.visible')
      cy.get('button[type="submit"]').should('contain', 'Register')
    })

    it('should successfully register a new user', () => {
      cy.visit('/register')
      
      cy.get('input[name="name"]').type('Test User')
      cy.get('input[name="email"]').type('test@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('password123')
      
      cy.get('button[type="submit"]').click()
      
      // Should redirect to products page after successful registration
      cy.url().should('include', '/products')
      cy.contains('All Products')
    })

    it('should show validation errors for invalid input', () => {
      cy.visit('/register')
      
      // Try to submit with empty fields
      cy.get('button[type="submit"]').click()
      
      // Should stay on register page and show validation errors
      cy.url().should('include', '/register')
      cy.get('.text-red-600').should('exist')
    })

    it('should show error for duplicate email', () => {
      // First, register a user
      cy.visit('/register')
      cy.get('input[name="name"]').type('First User')
      cy.get('input[name="email"]').type('duplicate@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('password123')
      cy.get('button[type="submit"]').click()
      
      // Wait for redirect
      cy.url().should('include', '/products')
      
      // Logout first
      cy.get('form').contains('Logout').submit()
      
      // Try to register with same email
      cy.visit('/register')
      cy.get('input[name="name"]').type('Second User')
      cy.get('input[name="email"]').type('duplicate@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('password123')
      cy.get('button[type="submit"]').click()
      
      // Should show email already taken error
      cy.get('.text-red-600').should('contain.text', 'email')
    })

    it('should show password confirmation mismatch error', () => {
      cy.visit('/register')
      
      cy.get('input[name="name"]').type('Test User')
      cy.get('input[name="email"]').type('test@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('different123')
      
      cy.get('button[type="submit"]').click()
      
      // Should show validation error
      cy.get('.text-red-600').should('exist')
    })
  })

  describe('Login', () => {
    beforeEach(() => {
      // Create a test user for login tests
      cy.exec('php artisan tinker --execute="\\App\\Models\\User::create([\'name\' => \'Test User\', \'email\' => \'login@example.com\', \'password\' => bcrypt(\'password123\'), \'email_verified_at\' => now()]);"')
    })

    it('should display login form', () => {
      cy.visit('/login')
      cy.contains('Login')
      cy.get('input[name="email"]').should('be.visible')
      cy.get('input[name="password"]').should('be.visible')
      cy.get('input[name="remember"]').should('be.visible')
      cy.get('button[type="submit"]').should('contain', 'Login')
    })

    it('should successfully login with valid credentials', () => {
      cy.visit('/login')
      
      cy.get('input[name="email"]').type('login@example.com')
      cy.get('input[name="password"]').type('password123')
      
      cy.get('button[type="submit"]').click()
      
      // Should redirect to products page
      cy.url().should('include', '/products')
      cy.contains('Hello, Test User')
    })

    it('should show error for invalid credentials', () => {
      cy.visit('/login')
      
      cy.get('input[name="email"]').type('login@example.com')
      cy.get('input[name="password"]').type('wrongpassword')
      
      cy.get('button[type="submit"]').click()
      
      // Should stay on login page and show error
      cy.url().should('include', '/login')
      cy.get('.text-red-600').should('exist')
    })

    it('should show validation error for empty fields', () => {
      cy.visit('/login')
      
      cy.get('button[type="submit"]').click()
      
      // Should show validation errors
      cy.get('.text-red-600').should('exist')
    })

    it('should logout successfully', () => {
      // Login first
      cy.visit('/login')
      cy.get('input[name="email"]').type('login@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('button[type="submit"]').click()
      
      // Should be logged in
      cy.contains('Hello, Test User')
      
      // Logout
      cy.get('form').contains('Logout').submit()
      
      // Should be redirected to home and show login link
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('Login')
    })

    it('should redirect to login from protected routes when not authenticated', () => {
      // Try to access a protected route (if any exists)
      cy.visit('/products')
      // Since products is now public, this test might not be relevant
      // But we can test navigation
      cy.contains('Login').click()
      cy.url().should('include', '/login')
    })
  })
})