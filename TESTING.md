# Cypress Testing Documentation

## Overview
This project includes comprehensive end-to-end testing using Cypress for authentication, CRUD operations, and integration testing.

## Test Structure

### 1. Authentication Tests (`auth.cy.ts`)
- **Register functionality**
  - Form display validation
  - Successful user registration
  - Validation error handling
  - Duplicate email prevention
  - Password confirmation mismatch

- **Login functionality**
  - Form display validation
  - Successful login with valid credentials
  - Invalid credentials error handling
  - Empty fields validation
  - Logout functionality

### 2. Products CRUD Tests (`products-crud.cy.ts`)
- **Products List**
  - Display products list page
  - Show seeded products
  - Navigation to create/detail pages

- **Create Product**
  - Form display and validation
  - Successful product creation
  - Field validation (name length, description length, negative price)
  - Cancel functionality

- **View Product**
  - Product details display
  - Navigation to edit page
  - Return to products list

- **Edit Product**
  - Edit form with pre-filled data
  - Successful product update
  - Validation error handling

- **Delete Product**
  - Delete from products list
  - Delete from product detail page
  - Confirmation dialog handling

### 3. Homepage Tests (`homepage.cy.ts`)
- **Welcome Page**
  - Page content display
  - Navigation menu
  - Featured products
  - CTA button functionality

- **Navigation**
  - Authenticated vs guest navigation
  - Logout functionality
  - Responsive design testing

### 4. Integration Tests (`integration.cy.ts`)
- **Complete User Journey**
  - Full registration and product management flow
  - Guest user product browsing
  - Login and product management

- **Error Handling**
  - Form validation errors
  - Duplicate email registration
  - Invalid login credentials

## Running Tests

### Prerequisites
1. Make sure Laravel server is running on `http://127.0.0.1:8000`
2. Ensure MySQL database is configured and accessible
3. Install Cypress dependencies: `npm install`

### Test Commands

```bash
# Open Cypress GUI for interactive testing
npm run test:open

# Run all tests in headless mode
npm run test

# Run specific test suites
npm run test:auth          # Authentication tests only
npm run test:products      # Products CRUD tests only
npm run test:homepage      # Homepage tests only
npm run test:integration   # Integration tests only

# Open Cypress with GUI
npm run cypress:open

# Run Cypress tests headless
npm run cypress:run
```

### Individual Test Execution

```bash
# Run specific test file
npx cypress run --spec "cypress/e2e/auth.cy.ts"
npx cypress run --spec "cypress/e2e/products-crud.cy.ts"
npx cypress run --spec "cypress/e2e/homepage.cy.ts"
npx cypress run --spec "cypress/e2e/integration.cy.ts"
```

## Test Data Management

### Database Reset
Tests automatically reset the database before each test using:
```javascript
cy.exec('php artisan migrate:fresh --seed')
```

### Custom Commands
The project includes custom Cypress commands in `cypress/support/commands.ts`:

- `cy.login(email, password)` - Login user
- `cy.register(name, email, password)` - Register new user
- `cy.resetDB()` - Reset database
- `cy.seedDB()` - Seed database
- `cy.createProduct(name, description, price, stock)` - Create product

### Usage Example
```javascript
// Using custom commands
cy.register('John Doe', 'john@example.com', 'password123')
cy.login('john@example.com', 'password123')
cy.createProduct('Test Product', 'Test Description', '10000', '5')
```

## Test Configuration

### Cypress Configuration (`cypress.config.ts`)
- Base URL: `http://127.0.0.1:8000`
- Viewport: 1280x720
- Timeouts: 10 seconds
- Video recording: Disabled
- Screenshots: Enabled on failure

### Environment Variables
- `DB_DATABASE`: Test database name (voc_test)

## Best Practices

1. **Test Isolation**: Each test resets the database to ensure clean state
2. **Data Management**: Use seeders for consistent test data
3. **Custom Commands**: Reuse common operations like login/register
4. **Assertions**: Clear and specific assertions for better debugging
5. **Error Handling**: Test both success and failure scenarios
6. **Responsive Design**: Test different viewport sizes

## Troubleshooting

### Common Issues

1. **Server not running**
   ```
   Error: connect ECONNREFUSED 127.0.0.1:8000
   ```
   Solution: Start Laravel server with `php artisan serve`

2. **Database connection issues**
   ```
   SQLSTATE[HY000] [2002] No connection could be made
   ```
   Solution: Ensure MySQL is running and database exists

3. **Test timeouts**
   ```
   Timed out after waiting 4000ms
   ```
   Solution: Increase timeout in cypress.config.ts or specific test

4. **Element not found**
   ```
   Timed out retrying after 4000ms
   ```
   Solution: Check selectors and ensure elements exist

### Debug Tips

1. Use Cypress GUI for visual debugging: `npm run test:open`
2. Add `cy.pause()` to pause test execution
3. Use `cy.debug()` to open browser developer tools
4. Check screenshots in `cypress/screenshots/` folder on failures
5. Use `cy.wait()` for timing issues

## Test Coverage

The test suite covers:
- ✅ User registration and authentication
- ✅ Products CRUD operations (Create, Read, Update, Delete)
- ✅ Navigation and routing
- ✅ Form validation
- ✅ Error handling
- ✅ Guest vs authenticated user flows
- ✅ Responsive design
- ✅ Integration scenarios
- ✅ Edge cases and error conditions

## Contributing

When adding new features:
1. Write corresponding Cypress tests
2. Follow existing test patterns
3. Update this documentation
4. Ensure tests pass before committing