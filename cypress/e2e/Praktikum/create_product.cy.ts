/// <reference types="cypress" />

Cypress.on('uncaught:exception', (err, runnable) => {
  // return false supaya Cypress tidak gagal karena uncaught JS errors
  return false
})


describe('Admin Product CRUD Tests via Navbar', () => {

  const baseUrl = 'http://localhost:8000'

  beforeEach(() => {
    // Buka halaman utama
    cy.visit(`${baseUrl}/`)

    // Klik menu 'Foods' atau 'Products' di navbar
    cy.get('a').contains('Foods').click() // pastikan text sesuai navbar
    cy.url().should('include', '/products')
  })

  it('should create a new product', () => {
    cy.visit(`${baseUrl}/products/create`)

    cy.get('input[name=name]').type('Produk Test Cypress')
    cy.get('textarea[name=description]').type('Deskripsi produk untuk testing Cypress')
    cy.get('input[name=price]').type('10000')
    cy.get('input[name=stock]').type('50')

    // cy.get('input[name=image]').attachFile('sample.jpg') // jika ingin tes upload

    cy.get('button[type=submit]').click()
    cy.url().should('include', '/products')
    cy.contains('Produk Test Cypress').should('exist')
  })

  it('should update an existing product', () => {
    cy.visit(`${baseUrl}/products`)
    cy.get('a').contains('Edit').first().click()
    cy.get('input[name=name]').clear().type('Produk Cypress Update')
    cy.get('button[type=submit]').click()
    cy.url().should('include', '/products')
    cy.contains('Produk Cypress Update').should('exist')
  })

  it('should delete a product', () => {
    cy.visit(`${baseUrl}/products`)
    cy.get('button').contains('Delete').first().click()
    cy.on('window:confirm', () => true)
    cy.contains('Produk Cypress Update').should('not.exist')
  })

})
