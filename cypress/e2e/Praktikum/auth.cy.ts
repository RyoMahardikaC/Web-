/// <reference types="cypress" />

describe('Auth Tests', () => {

  const baseUrl = 'http://127.0.0.1:8000'

  it('should register a new user', () => {
    cy.visit(`${baseUrl}/register`)

    // Isi form register
    cy.get('input[name=name]').type('Cypress Test User')
    cy.get('input[name=email]').type('cypress_user@example.com')
    cy.get('input[name=password]').type('password123')
    cy.get('input[name=password_confirmation]').type('password123')
    cy.get('button[type=submit]').click()

    // Cek redirect ke dashboard/home setelah register
    cy.url().should('include', '/')
  })

  it('should login with existing user', () => {
    cy.visit(`${baseUrl}/login`)

    // Isi form login
    cy.get('input[name=email]').type('cypress_user@example.com')
    cy.get('input[name=password]').type('password123')
    cy.get('button[type=submit]').click()

    // Cek redirect setelah login
    cy.url().should('include', '/')
  })

})
