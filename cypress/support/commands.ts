/// <reference types="cypress" />

// Custom commands for Laravel application testing

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login user
       */
      login(email: string, password: string): Chainable<void>
      
      /**
       * Custom command to register user
       */
      register(name: string, email: string, password: string): Chainable<void>
      
      /**
       * Custom command to reset database
       */
      resetDB(): Chainable<void>
      
      /**
       * Custom command to seed database
       */
      seedDB(): Chainable<void>
      
      /**
       * Custom command to create a product
       */
      createProduct(name: string, description: string, price: string, stock: string): Chainable<void>
    }
  }
}

// Login command
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login')
  cy.get('input[name="email"]').type(email)
  cy.get('input[name="password"]').type(password)
  cy.get('button[type="submit"]').click()
})

// Register command
Cypress.Commands.add('register', (name: string, email: string, password: string) => {
  cy.visit('/register')
  cy.get('input[name="name"]').type(name)
  cy.get('input[name="email"]').type(email)
  cy.get('input[name="password"]').type(password)
  cy.get('input[name="password_confirmation"]').type(password)
  cy.get('button[type="submit"]').click()
})

// Reset database command
Cypress.Commands.add('resetDB', () => {
  cy.exec('php artisan migrate:fresh')
})

// Seed database command
Cypress.Commands.add('seedDB', () => {
  cy.exec('php artisan db:seed')
})

// Create product command
Cypress.Commands.add('createProduct', (name: string, description: string, price: string, stock: string) => {
  cy.visit('/products-create')
  cy.get('input[name="name"]').type(name)
  cy.get('textarea[name="description"]').type(description)
  cy.get('input[name="price"]').type(price)
  cy.get('input[name="stock"]').type(stock)
  cy.get('button[type="submit"]').click()
})

export {}