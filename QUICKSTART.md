# Quick Start Guide

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Verify Environment

The `.env` file is already configured with SauceDemo credentials.

### 4. Start the Application

```bash
npm run dev
```

This starts:

- Backend API: http://localhost:3001
- Frontend: http://localhost:3000

### 5. Open in Browser

Navigate to: **http://localhost:3000**

---

## Testing

### Run Unit Tests

```bash
npm test
```

### Run E2E Tests

**Important**: Start the app first with `npm run dev`, then in a new terminal:

```bash
npm run test:e2e
```

---

## Quick Test Flow

1. **Search Screen**:
   - Search for "backpack"
   - Set max price to 50
   - Click "Start Automation"

2. **Results Screen**:
   - Click "Add to Cart" on any product

3. **Shipping Screen**:
   - First Name: John
   - Last Name: Doe
   - Address: 123 Main St
   - City: New York
   - State: NY
   - Zip: 10001
   - Click "Complete Checkout"

4. **Final Screen**:
   - View the checkout screenshot
   - See order confirmation

---

## Common Commands

| Command            | Description              |
| ------------------ | ------------------------ |
| `npm run dev`      | Start frontend + backend |
| `npm run server`   | Start backend only       |
| `npm run client`   | Start frontend only      |
| `npm test`         | Run unit tests           |
| `npm run test:e2e` | Run E2E tests            |
| `npm run build`    | Production build         |

---

## Troubleshooting

**Port already in use?**

- Change `PORT=3001` in `.env` to another port (e.g., 3002)

**Can't connect to server?**

- Ensure backend is running: `npm run server`
- Check console for errors

**Playwright browser not found?**

```bash
npx playwright install
```

---

## Project Structure Quick Reference

```
.
├── backend/
│   ├── automation/      # Playwright automation
│   ├── domain/          # Business models
│   ├── services/        # Business logic
│   ├── api/             # REST endpoints
│   └── server.js        # Express server
├── src/
│   ├── components/      # React components
│   ├── App.jsx          # Main app
│   └── main.jsx         # Entry point
├── __tests__/           # Unit tests
├── e2e/                 # E2E tests
└── screenshots/         # Generated proofs
```

---

**Ready to go!** 🚀
