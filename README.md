# Web E-Commerce Automation Assignment

A full-stack web application that automates product search and purchase on an e-commerce site using **Playwright** for browser automation.

## 🎯 Project Overview

This application demonstrates automated e-commerce workflows with a React frontend and Node.js/Express backend. It uses Playwright to:

- Navigate to an e-commerce site (SauceDemo)
- Search for products based on user criteria
- Add products to cart
- Complete checkout with shipping details
- Capture proof-of-purchase screenshots

## 🏗️ Architecture

The project follows a clean, layered architecture:

```
├── backend/
│   ├── automation/          # Playwright automation layer
│   │   ├── EcommerceAutomation.js  # Main automation orchestrator
│   │   ├── Logger.js               # Structured logging
│   │   └── RetryHelper.js          # Retry logic for resilience
│   ├── domain/              # Domain models
│   │   ├── Product.js              # Product entity & normalization
│   │   ├── Cart.js                 # Shopping cart logic
│   │   ├── Order.js                # Order entity
│   │   └── ShippingDetails.js      # Shipping validation
│   ├── services/            # Business logic layer
│   │   └── AutomationService.js    # Coordinates automation flow
│   ├── api/                 # REST API endpoints
│   │   └── automationRoutes.js     # HTTP routes
│   └── server.js            # Express server entry point
├── src/                     # React frontend
│   ├── components/          # UI components
│   │   ├── SearchScreen.jsx
│   │   ├── ResultsScreen.jsx
│   │   ├── ShippingScreen.jsx
│   │   ├── FinalScreen.jsx
│   │   └── StatusComponent.jsx
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── __tests__/               # Unit tests
├── e2e/                     # E2E tests
└── screenshots/             # Generated checkout proofs
```

## 📋 Prerequisites

- **Node.js** 18+
- **npm** 8+
- Internet connection (for accessing SauceDemo)

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

The `.env` file contains:

```env
PORT=3001
ECOMMERCE_URL=https://www.saucedemo.com
ECOMMERCE_USERNAME=standard_user
ECOMMERCE_PASSWORD=secret_sauce
HEADLESS=false
```

**Environment Variables Explained:**

- `PORT`: Backend API server port
- `ECOMMERCE_URL`: Target e-commerce website
- `ECOMMERCE_USERNAME`: Login credentials for SauceDemo
- `ECOMMERCE_PASSWORD`: Login password
- `HEADLESS`: Set to `true` for headless browser mode, `false` to see the automation in action

### 4. Run the Application

Start both frontend and backend:

```bash
npm run dev
```

This will start:

- **Backend API** on http://localhost:3001
- **Frontend** on http://localhost:3000

Open your browser and navigate to **http://localhost:3000**

## 🎬 Application Flow

### Screen 1: Search

1. Enter a search query (e.g., "backpack") or leave empty for all products
2. Optionally set a maximum price filter
3. Click "Start Automation"

### Screen 2: Results

1. View products matching your search criteria
2. Click "Add to Cart" on your desired product
3. Automation adds the product to cart and navigates to checkout

### Screen 3: Shipping Details

1. Fill in shipping information:
   - First Name, Last Name
   - Address, City, State, Zip Code
   - Country
2. Click "Complete Checkout"

### Screen 4: Final

1. View order confirmation
2. See the checkout screenshot as proof of completion
3. Option to start a new order

### Status Component (Sidebar)

- **Always visible** on every screen
- Shows current automation step
- Displays progress bar
- Shows errors if any occur

## 🤖 Automation Technical Details

### Key Features

1. **Explicit Waits**: Uses Playwright's `waitForSelector` with timeouts (no fixed sleeps)
2. **Retry Logic**: Automatic retries on transient failures with exponential backoff
3. **Error Handling**: Comprehensive try-catch blocks with meaningful error messages
4. **Structured Logging**: JSON-formatted logs with requestId, timestamps, and step durations

### Automation Steps

```javascript
1. initialize()       // Launch browser
2. login()            // Authenticate to e-commerce site
3. searchProducts()   // Extract products from DOM
4. addToCart()        // Add selected product
5. navigateToCheckout() // Go to checkout page
6. fillShippingDetails() // Fill shipping form
7. completeCheckout() // Finalize order & capture screenshot
8. close()            // Clean up browser session
```

### Logging Example

```json
{
  "requestId": "a1b2c3d4-5678-90ab-cdef-1234567890ab",
  "timestamp": "2026-02-16T10:30:45.123Z",
  "step": "add_to_cart",
  "status": "completed",
  "runtime": 2341,
  "productId": "product-1"
}
```

## 🧪 Testing

### Run Unit Tests

```bash
npm test
```

Unit tests cover:

- Product normalization and filtering
- Shipping details validation
- Cart operations (add, remove, calculate total)

### Run E2E Tests

First, ensure the app is running:

```bash
npm run dev
```

Then in another terminal:

```bash
npm run test:e2e
```

E2E test performs:

1. Complete flow from search to checkout
2. Screenshot verification
3. Form validation testing

## 📁 Key Files

| File                                        | Description                                |
| ------------------------------------------- | ------------------------------------------ |
| `backend/automation/EcommerceAutomation.js` | Core Playwright automation logic           |
| `backend/services/AutomationService.js`     | Business logic & session management        |
| `backend/api/automationRoutes.js`           | REST API endpoints                         |
| `src/App.jsx`                               | Main React component with state management |
| `src/components/StatusComponent.jsx`        | Progress tracking UI                       |
| `__tests__/domain/Product.test.js`          | Product model unit tests                   |
| `e2e/automation.spec.js`                    | End-to-end test suite                      |

## 🎨 Frontend Technologies

- **React** 18 - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with gradients and animations

## 🔧 Backend Technologies

- **Node.js** - Runtime environment
- **Express** - Web framework
- **Playwright** - Browser automation
- **Jest** - Testing framework

## 📸 Screenshots

Checkout screenshots are saved in the `screenshots/` directory with the naming pattern:

```
checkout-{requestId}.png
```

## 🔍 API Endpoints

### POST `/api/automation/search`

**Request:**

```json
{
  "query": "backpack",
  "filters": { "maxPrice": 50 }
}
```

**Response:**

```json
{
  "success": true,
  "requestId": "uuid",
  "products": [...],
  "currentStep": "results"
}
```

### POST `/api/automation/select-product`

**Request:**

```json
{
  "requestId": "uuid",
  "productId": "product-1"
}
```

### POST `/api/automation/checkout`

**Request:**

```json
{
  "requestId": "uuid",
  "shippingDetails": {
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

**Response:**

```json
{
  "success": true,
  "order": {
    "requestId": "uuid",
    "status": "completed",
    "screenshot": "/screenshots/checkout-uuid.png"
  },
  "currentStep": "complete"
}
```

## 🐛 Troubleshooting

### Issue: Playwright browser not found

```bash
npx playwright install
```

### Issue: Port already in use

Change the `PORT` in `.env` file to a different port (e.g., 3002)

### Issue: Connection refused

Ensure both frontend and backend are running with `npm run dev`

### Issue: Login failed

Verify credentials in `.env` match SauceDemo's test credentials

## 📝 Assignment Requirements Checklist

✅ **Automation (35%)**

- Explicit waits (no fixed sleep)
- Retry logic with exponential backoff
- Structured logging (requestId, step, runtime, errors)
- Error handling throughout

✅ **Flow Correctness (25%)**

- 4 screens: Search → Results → Shipping → Final
- Status component on all screens
- Product selection and checkout completion
- Screenshot capture

✅ **Architecture (20%)**

- Layered architecture (automation, domain, services, api, frontend)
- Clean separation of concerns
- Domain models (Product, Cart, Order, ShippingDetails)

✅ **Testing (10%)**

- Unit tests for Product normalization and filtering
- Unit tests for ShippingDetails validation
- E2E test covering full flow

✅ **Documentation (10%)**

- Comprehensive README.md
- AI_USAGE.md (see separate file)
- Clear setup instructions
- Architecture explanation

## 👨‍💻 Development

To run frontend and backend separately:

```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

## 📦 Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## 🔐 Security Notes

- Never commit `.env` file to version control
- SauceDemo credentials are for testing only
- In production, use secure credential management

## 📄 License

ISC

---

**Author**: Yisroel  
**Date**: February 16, 2026  
**Assignment**: Web E-Commerce Automation
