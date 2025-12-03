describe('Products CRUD Tests', () => {
  beforeEach(() => {
    // Reset database dan seed data sebelum setiap test
    cy.exec('php artisan migrate:fresh --seed')
  })

  describe('Products List', () => {
    it('should display products list page', () => {
      cy.visit('/products')
      cy.contains('All Products')
      cy.get('a').contains('Add New Product').should('be.visible')
    })

    it('should display seeded products', () => {
      cy.visit('/products')
      
      // Check if products from seeder are displayed
      cy.contains('Nasi Goreng Spesial')
      cy.contains('Sate Ayam Madura')
      cy.contains('Gado-Gado Siram')
      
      // Check product cards have required elements
      cy.get('.bg-white.rounded-lg.shadow-md').should('have.length.at.least', 3)
      cy.get('.text-green-600.font-bold').should('contain', 'Rp')
    })

    it('should navigate to create product page', () => {
      cy.visit('/products')
      cy.get('a').contains('Add New Product').click()
      cy.url().should('include', '/products-create')
      cy.contains('Add New Product')
    })

    it('should navigate to product detail page', () => {
      cy.visit('/products')
      cy.get('a').contains('View').first().click()
      cy.url().should('match', /\/products\/\d+$/)
      cy.contains('Description')
      cy.contains('Price')
      cy.contains('Stock Available')
    })
  })

  describe('Create Product', () => {
    it('should display create product form', () => {
      cy.visit('/products-create')
      cy.contains('Add New Product')
      cy.get('input[name="name"]').should('be.visible')
      cy.get('textarea[name="description"]').should('be.visible')
      cy.get('input[name="price"]').should('be.visible')
      cy.get('input[name="stock"]').should('be.visible')
      cy.get('button[type="submit"]').should('contain', 'Add Product')
    })

    it('should successfully create a new product', () => {
      cy.visit('/products-create')
      
      cy.get('input[name="name"]').type('Pizza Margherita')
      cy.get('textarea[name="description"]').type('Delicious pizza with fresh tomatoes, mozzarella, and basil')
      cy.get('input[name="price"]').type('45000')
      cy.get('input[name="stock"]').type('20')
      
      cy.get('button[type="submit"]').click()
      
      // Should redirect to products list
      cy.url().should('include', '/products')
      cy.get('.bg-green-100').should('contain', 'Product created successfully')
      cy.contains('Pizza Margherita')
    })

    it('should show validation errors for empty fields', () => {
      cy.visit('/products-create')
      cy.get('button[type="submit"]').click()
      
      // Should stay on create page and show validation errors
      cy.url().should('include', '/products-create')
      cy.get('.text-red-600').should('exist')
    })

    it('should show validation error for short name', () => {
      cy.visit('/products-create')
      
      cy.get('input[name="name"]').type('ABC') // Less than 5 characters
      cy.get('textarea[name="description"]').type('Valid description with more than 10 characters')
      cy.get('input[name="price"]').type('10000')
      cy.get('input[name="stock"]').type('5')
      
      cy.get('button[type="submit"]').click()
      
      cy.get('.text-red-600').should('contain.text', 'name')
    })

    it('should show validation error for short description', () => {
      cy.visit('/products-create')
      
      cy.get('input[name="name"]').type('Valid Product Name')
      cy.get('textarea[name="description"]').type('Short') // Less than 10 characters
      cy.get('input[name="price"]').type('10000')
      cy.get('input[name="stock"]').type('5')
      
      cy.get('button[type="submit"]').click()
      
      cy.get('.text-red-600').should('contain.text', 'description')
    })

    it('should show validation error for negative price', () => {
      cy.visit('/products-create')
      
      cy.get('input[name="name"]').type('Valid Product Name')
      cy.get('textarea[name="description"]').type('Valid description with sufficient length')
      cy.get('input[name="price"]').type('-100')
      cy.get('input[name="stock"]').type('5')
      
      cy.get('button[type="submit"]').click()
      
      cy.get('.text-red-600').should('contain.text', 'price')
    })

    it('should cancel creation and return to products list', () => {
      cy.visit('/products-create')
      cy.get('a').contains('Cancel').click()
      cy.url().should('include', '/products')
    })
  })

  describe('View Product', () => {
    it('should display product details correctly', () => {
      cy.visit('/products')
      cy.get('a').contains('View').first().click()
      
      // Should show product details
      cy.get('h1').should('exist') // Product name
      cy.contains('Description')
      cy.contains('Price')
      cy.contains('Stock Available')
      cy.contains('Rp ')
      
      // Should have action buttons
      cy.get('a').contains('Edit Product').should('be.visible')
      cy.get('a').contains('Back to Products').should('be.visible')
      cy.get('button').contains('Delete Product').should('be.visible')
    })

    it('should navigate to edit page from product detail', () => {
      cy.visit('/products')
      cy.get('a').contains('View').first().click()
      cy.get('a').contains('Edit Product').click()
      cy.url().should('match', /\/products\/\d+\/edit$/)
      cy.contains('Edit Product')
    })

    it('should return to products list from product detail', () => {
      cy.visit('/products')
      cy.get('a').contains('View').first().click()
      cy.get('a').contains('Back to Products').click()
      cy.url().should('include', '/products')
      cy.contains('All Products')
    })
  })

  describe('Edit Product', () => {
    it('should display edit form with current product data', () => {
      cy.visit('/products')
      cy.get('a').contains('Edit').first().click()
      
      cy.url().should('match', /\/products\/\d+\/edit$/)
      cy.contains('Edit Product')
      
      // Form fields should be populated with existing data
      cy.get('input[name="name"]').should('not.have.value', '')
      cy.get('textarea[name="description"]').should('not.have.value', '')
      cy.get('input[name="price"]').should('not.have.value', '')
      cy.get('input[name="stock"]').should('not.have.value', '')
    })

    it('should successfully update product', () => {
      cy.visit('/products')
      cy.get('a').contains('Edit').first().click()
      
      // Update product details
      cy.get('input[name="name"]').clear().type('Updated Product Name')
      cy.get('textarea[name="description"]').clear().type('Updated description with new content')
      cy.get('input[name="price"]').clear().type('35000')
      cy.get('input[name="stock"]').clear().type('15')
      
      cy.get('button[type="submit"]').click()
      
      // Should redirect to products list with success message
      cy.url().should('include', '/products')
      cy.get('.bg-green-100').should('contain', 'Product updated successfully')
      cy.contains('Updated Product Name')
    })

    it('should show validation errors for invalid data on update', () => {
      cy.visit('/products')
      cy.get('a').contains('Edit').first().click()
      
      // Clear required field
      cy.get('input[name="name"]').clear()
      cy.get('button[type="submit"]').click()
      
      // Should show validation error
      cy.get('.text-red-600').should('exist')
    })

    it('should cancel edit and return to products list', () => {
      cy.visit('/products')
      cy.get('a').contains('Edit').first().click()
      cy.get('a').contains('Cancel').click()
      cy.url().should('include', '/products')
    })
  })

  describe('Delete Product', () => {
    it('should delete product from products list', () => {
      cy.visit('/products')
      
      // Get initial product count
      cy.get('.bg-white.rounded-lg.shadow-md').then($cards => {
        const initialCount = $cards.length
        
        // Delete first product
        cy.get('button').contains('Delete').first().click()
        
        // Should redirect back with success message
        cy.url().should('include', '/products')
        cy.get('.bg-green-100').should('contain', 'Product deleted successfully')
        
        // Product count should decrease
        cy.get('.bg-white.rounded-lg.shadow-md').should('have.length', initialCount - 1)
      })
    })

    it('should delete product from product detail page', () => {
      cy.visit('/products')
      
      // Go to product detail
      cy.get('a').contains('View').first().click()
      
      // Get product name for verification
      cy.get('h1').then($title => {
        const productName = $title.text()
        
        // Delete product
        cy.get('button').contains('Delete Product').click()
        
        // Should redirect to products list
        cy.url().should('include', '/products')
        cy.get('.bg-green-100').should('contain', 'Product deleted successfully')
        
        // Product should no longer exist in list
        cy.get('body').should('not.contain', productName)
      })
    })

    it('should show confirmation dialog before deleting', () => {
      cy.visit('/products')
      
      // Stub the confirm dialog
      cy.window().then((win) => {
        cy.stub(win, 'confirm').returns(false) // User cancels
      })
      
      cy.get('button').contains('Delete').first().click()
      
      // Should not delete the product (no success message)
      cy.get('.bg-green-100').should('not.exist')
    })
  })

  describe('Empty State', () => {
    it('should show empty state when no products exist', () => {
      // Clear all products
      cy.exec('php artisan migrate:fresh') // No seed
      
      cy.visit('/products')
      cy.contains('No products available')
      cy.get('a').contains('Add your first product').should('be.visible')
    })

    it('should navigate to create form from empty state', () => {
      cy.exec('php artisan migrate:fresh') // No seed
      
      cy.visit('/products')
      cy.get('a').contains('Add your first product').click()
      cy.url().should('include', '/products-create')
    })
  })

  describe('Product Search and Filter', () => {
    it('should display all products without filter', () => {
      cy.visit('/products')
      cy.get('.bg-white.rounded-lg.shadow-md').should('have.length.at.least', 3)
    })

    it('should show correct product information format', () => {
      cy.visit('/products')
      
      // Check price formatting
      cy.get('.text-green-600.font-bold').should('contain', 'Rp ')
      cy.get('.text-green-600.font-bold').should('match', /Rp \d{1,3}(\.\d{3})*/
)
      
      // Check stock information
      cy.get('.text-gray-500.text-sm').should('contain', 'Stock: ')
    })
  })
})