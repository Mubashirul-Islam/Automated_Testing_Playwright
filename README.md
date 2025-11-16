# Automated Testing Using Playwright

This project uses Playwright with a Page Object Model (POM) to test the Sauce Demo site.

## Structure

- `tests/saucedemo.pom.spec.js`: Example e2e test using POM.
- `pages/`: Reusable page objects
  - `LoginPage.js`: Login flow.
  - `InventoryPage.js`: Product listing interactions.
  - `CartPage.js`: Cart assertions/selectors.
  - `Menu.js`: Burger menu + logout.

## Prerequisites

- Node.js 18+ recommended
- Playwright dependencies installed

## Install & Run

```powershell
# Install dependencies
npm install

# (Optional) ensure browsers are installed
npx playwright install

# Run all tests
npx playwright test

# Run headed / with UI
npx playwright test --headed
npx playwright test --ui

# Run this specific test file
npx playwright test tests/saucedemo.pom.spec.js

# Run by title
npx playwright test -g "login add to cart and logout"
```

