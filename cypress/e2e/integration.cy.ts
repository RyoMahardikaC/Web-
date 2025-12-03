describe('Integration Tests - Complete User Journey', () => {
  beforeEach(() => {
    // Reset database sebelum setiap test
    cy.exec('php artisan migrate:fresh --seed')
  })

  describe('Complete User Journey', () => {
    it('should complete full user registration and product management flow', () => {
      // 1. Visit homepage
      cy.visit('/')
      cy.contains('WarungVOC')
      cy.contains('Delicious Food Menu')

      // 2. Register new user
      cy.get('a').contains('Register').click()
      cy.url().should('include', '/register')
      
      cy.get('input[name="name"]').type('John Doe')
      cy.get('input[name="email"]').type('john@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('password123')
      cy.get('button[type="submit"]').click()

      // Should redirect to products after registration
      cy.url().should('include', '/products')
      cy.contains('Hello, John Doe')

      // 3. View existing products
      cy.contains('All Products')
      cy.get('.bg-white.rounded-lg.shadow-md').should('have.length.at.least', 3)

      // 4. Create new product
      cy.get('a').contains('Add New Product').click()
      cy.url().should('include', '/products-create')
      
      cy.get('input[name="name"]').type('Burger Spesial')
      cy.get('textarea[name="description"]').type('Burger dengan daging sapi premium dan sayuran segar')
      cy.get('input[name="price"]').type('35000')
      cy.get('input[name="stock"]').type('25')
      cy.get('button[type="submit"]').click()

      // Should return to products list with new product
      cy.url().should('include', '/products')
      cy.get('.bg-green-100').should('contain', 'Product created successfully')
      cy.contains('Burger Spesial')

      // 5. View product detail
      cy.contains('Burger Spesial').closest('.bg-white').find('a').contains('View').click()
      cy.url().should('match', /\/products\/\d+$/)
      cy.contains('Burger Spesial')
      cy.contains('Burger dengan daging sapi premium')
      cy.contains('Rp 35.000')
      cy.contains('Stock Available')
      cy.contains('25')

      // 6. Edit the product
      cy.get('a').contains('Edit Product').click()
      cy.url().should('match', /\/products\/\d+\/edit$/)
      
      cy.get('input[name="name"]').clear().type('Premium Burger Deluxe')
      cy.get('input[name="price"]').clear().type('45000')
      cy.get('button[type="submit"]').click()

      // Should return to products list with updated product
      cy.url().should('include', '/products')
      cy.get('.bg-green-100').should('contain', 'Product updated successfully')
      cy.contains('Premium Burger Deluxe')
      cy.contains('Rp 45.000')

      // 7. Delete the product
      cy.contains('Premium Burger Deluxe').closest('.bg-white').find('button').contains('Delete').click()
      cy.url().should('include', '/products')
      cy.get('.bg-green-100').should('contain', 'Product deleted successfully')
      cy.get('body').should('not.contain', 'Premium Burger Deluxe')

      // 8. Logout
      cy.get('form').contains('Logout').submit()
      cy.url().should('eq', Cypress.config().baseUrl + '/')
      cy.contains('Login') // Should show login link again
      cy.contains('Hello, John Doe').should('not.exist')
    })

    it('should handle guest user product browsing flow', () => {
      // 1. Visit homepage as guest
      cy.visit('/')
      cy.contains('Login') // Should see login option
      cy.contains('Register') // Should see register option

      // 2. Browse products without login
      cy.get('a').contains('Products').click()
      cy.url().should('include', '/products')
      cy.contains('All Products')

      // 3. View product details
      cy.get('a').contains('View').first().click()
      cy.url().should('match', /\/products\/\d+$/)
      cy.contains('Description')
      cy.contains('Price')

      // 4. Try to create product (should work as no login required)
      cy.visit('/products-create')
      cy.contains('Add New Product')
      
      cy.get('input[name="name"]').type('Guest Product')
      cy.get('textarea[name="description"]').type('Product created by guest user without login')
      cy.get('input[name="price"]').type('15000')
      cy.get('input[name="stock"]').type('10')
      cy.get('button[type="submit"]').click()

      // Should successfully create product
      cy.url().should('include', '/products')
      cy.get('.bg-green-100').should('contain', 'Product created successfully')
      cy.contains('Guest Product')
    })

    it('should handle login and product management flow', () => {
      // 1. Create user first
      cy.exec('php artisan tinker --execute="\\App\\Models\\User::create([\'name\' => \'Manager User\', \'email\' => \'manager@example.com\', \'password\' => bcrypt(\'password123\'), \'email_verified_at\' => now()]);"')

      // 2. Login
      cy.visit('/login')
      cy.get('input[name="email"]').type('manager@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('button[type="submit"]').click()

      // Should redirect to products
      cy.url().should('include', '/products')
      cy.contains('Hello, Manager User')

      // 3. Manage multiple products
      const products = [
        { name: 'Produk A', desc: 'Deskripsi produk A yang sangat menarik', price: '20000', stock: '15' },
        { name: 'Produk B', desc: 'Deskripsi produk B yang sangat lezat', price: '25000', stock: '20' },
        { name: 'Produk C', desc: 'Deskripsi produk C yang sangat berkualitas', price: '30000', stock: '10' }
      ]

      products.forEach((product, index) => {
        // Create product
        cy.get('a').contains('Add New Product').click()
        cy.get('input[name="name"]').type(product.name)
        cy.get('textarea[name="description"]').type(product.desc)
        cy.get('input[name="price"]').type(product.price)
        cy.get('input[name="stock"]').type(product.stock)
        cy.get('button[type="submit"]').click()

        cy.get('.bg-green-100').should('contain', 'Product created successfully')
        cy.contains(product.name)
      })

      // Verify all products created
      products.forEach((product) => {
        cy.contains(product.name)
      })

      // Edit first product
      cy.contains('Produk A').closest('.bg-white').find('a').contains('Edit').click()
      cy.get('input[name="name"]').clear().type('Produk A Updated')
      cy.get('button[type="submit"]').click()
      cy.contains('Produk A Updated')

      // Delete second product
      cy.contains('Produk B').closest('.bg-white').find('button').contains('Delete').click()
      cy.get('body').should('not.contain', 'Produk B')
    })
  })

  describe('Error Handling and Edge Cases', () => {
    it('should handle form validation errors gracefully', () => {
      // Test registration validation
      cy.visit('/register')
      cy.get('button[type="submit"]').click()
      cy.get('.text-red-600').should('exist')
      cy.url().should('include', '/register')

      // Test login validation
      cy.visit('/login')
      cy.get('button[type="submit"]').click()
      cy.get('.text-red-600').should('exist')
      cy.url().should('include', '/login')

      // Test product creation validation
      cy.visit('/products-create')
      cy.get('button[type="submit"]').click()
      cy.get('.text-red-600').should('exist')
      cy.url().should('include', '/products-create')
    })

    it('should handle duplicate email registration', () => {
      // Create user first
      cy.visit('/register')
      cy.get('input[name="name"]').type('First User')
      cy.get('input[name="email"]').type('duplicate@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('password123')
      cy.get('button[type="submit"]').click()

      // Logout
      cy.get('form').contains('Logout').submit()

      // Try to register with same email
      cy.visit('/register')
      cy.get('input[name="name"]').type('Second User')
      cy.get('input[name="email"]').type('duplicate@example.com')
      cy.get('input[name="password"]').type('password123')
      cy.get('input[name="password_confirmation"]').type('password123')
      cy.get('button[type="submit"]').click()

      // Should show validation error
      cy.get('.text-red-600').should('exist')
      cy.url().should('include', '/register')
    })

    it('should handle invalid login credentials', () => {
      cy.visit('/login')
      cy.get('input[name="email"]').type('nonexistent@example.com')
      cy.get('input[name="password"]').type('wrongpassword')
      cy.get('button[type="submit"]').click()

      // Should show error and stay on login page
      cy.get('.text-red-600').should('exist')
      cy.url().should('include', '/login')
    })
  })

  describe('Navigation and URL Handling', () => {
    it('should handle direct URL access correctly', () => {
      // Direct access to products
      cy.visit('/products')
      cy.contains('All Products')

      // Direct access to create form
      cy.visit('/products-create')
      cy.contains('Add New Product')

      // Direct access to login
      cy.visit('/login')
      cy.contains('Login')

      // Direct access to register
      cy.visit('/register')
      cy.contains('Register')
    })

    it('should handle browser back/forward navigation', () => {
      cy.visit('/')
      cy.get('a').contains('Products').click()
      cy.url().should('include', '/products')

      cy.go('back')
      cy.url().should('eq', Cypress.config().baseUrl + '/')

      cy.go('forward')
      cy.url().should('include', '/products')
    })

    it('should handle page refresh', () => {
      cy.visit('/products')
      cy.reload()
      cy.contains('All Products')

      cy.visit('/products-create')
      cy.reload()
      cy.contains('Add New Product')
    })
  })
})