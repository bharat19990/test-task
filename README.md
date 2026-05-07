# SecurePay — Payment Gateway Simulation

A production-quality frontend payment gateway simulation built with **Next.js 15 App Router**, **TypeScript**, and modern fintech-inspired design. This application demonstrates a real-world payment flow — including form validation, live card preview, retry logic, idempotency, and transaction history — without using any third-party payment SDKs (Stripe, Razorpay, PayPal, etc.).


## 📦 Setup Instructions

### Prerequisites

- **Node.js** — version 18.18 or higher (LTS recommended)
- **npm** — version 9+ (bundled with Node.js)
- A modern browser (Chrome, Firefox, Edge, Safari)

### Installation

1. **Clone the repository**

```bash
git clone <repo-url>
cd task
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

4. **Open the app**

Navigate to [http://localhost:3000](http://localhost:3000) in your browser. The app runs entirely locally — no external API keys, databases, or environment variables are required.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

---

## 🚀 Features

### Payment Form
- Cardholder name, card number, expiry date, CVV, amount, and currency fields
- Real-time validation powered by Zod + React Hook Form (errors shown on blur and while typing)
- Auto-formatting of card number with spaces (Visa/MC: 4-4-4-4, Amex: 4-6-5)
- Dynamic card type detection based on number prefix (Visa: 4xxx, MC: 51-55xx, Amex: 34/37xx)
- Past-date rejection for expiry (compares against current month/year)
- CVV length adapts based on detected card type (3 digits for Visa/MC, 4 for Amex)
- Submit button remains disabled until all fields pass validation

### Live Card Preview
- Premium glassmorphism card design with gradient backgrounds
- Real-time updates as the user types (name, number, expiry all reflect instantly)
- Dynamic card type badge (VISA / MASTERCARD / AMEX) appears based on card number
- Smooth 3D hover tilt and scale animation via Framer Motion

### Payment Lifecycle Management
- Full state machine: `idle` → `processing` → `success` | `failed` | `timeout`
- Minimum 2-second processing animation for realistic UX
- Double-submission prevention using a `useRef` guard
- Animated status screens with icons and progress indicators for each outcome

### Mock Payment Gateway API
- Next.js API Route at `/api/pay` simulating a real payment backend
- Randomized outcomes: 60% success, 25% failure (with random decline reasons), 15% timeout
- Timeout simulation: 8-second server delay (client-side AbortController fires at 6 seconds)

### Timeout & Error Handling
- `AbortController` with configurable 6-second timeout
- Three distinct error categories: API error, network error, and timeout — each handled separately
- User-friendly error messages only; raw error details are never exposed to the UI

### Retry System
- Maximum 3 attempts per payment flow
- Retry button appears only on failure/timeout screens
- Attempt counter visible during processing and on result screens
- After max attempts, a "Start New Payment" option replaces the retry button

### Idempotency
- Unique transaction ID generated via `crypto.randomUUID()` on first submission
- Same transaction ID is reused across all retry attempts
- Duplicate prevention: if a transaction ID already exists in history, it updates instead of creating a new entry

### Transaction History
- All transactions persisted to `localStorage` and restored on page refresh
- Real-time updates: transaction appears immediately in the sidebar when payment begins
- Click any transaction to view full details in an accessible modal
- Details include: transaction ID, amount, currency, card type, cardholder name, status, timestamp, attempt count, and failure reason (if applicable)

---

## 🏗️ Architecture

### Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 15 (App Router) | Framework & API Routes |
| TypeScript (strict mode) | Type safety across the entire codebase |
| Zustand | Lightweight global state management |
| React Hook Form | Performant form handling with minimal re-renders |
| Zod | Runtime schema validation for form fields |
| Tailwind CSS v4 | Utility-first styling with custom CSS classes |
| Framer Motion | Page transitions, micro-animations, and 3D effects |
| Lucide React | Consistent, tree-shakeable icon library |
| localStorage | Client-side transaction persistence |
| Fetch API + AbortController | HTTP requests with timeout support |

### Folder Structure

```
src/
├── app/
│   ├── api/pay/route.ts       # Mock payment gateway API endpoint
│   ├── layout.tsx             # Root layout with metadata
│   ├── page.tsx               # Home page (dashboard)
│   └── globals.css            # Global styles, CSS custom classes, theme
├── components/
│   ├── payment/
│   │   ├── PaymentForm.tsx    # Main form orchestrator
│   │   ├── CardPreview.tsx    # Live glassmorphism card component
│   │   ├── CardInput.tsx      # Card fields (name, number, expiry, CVV)
│   │   ├── CurrencySelector.tsx
│   │   ├── AmountInput.tsx
│   │   ├── SubmitButton.tsx
│   │   ├── StatusScreen.tsx   # Processing / success / failure / timeout screens
│   │   └── RetrySection.tsx
│   ├── transaction/
│   │   ├── TransactionHistory.tsx
│   │   ├── TransactionCard.tsx
│   │   └── TransactionDetails.tsx
│   └── shared/
│       ├── Modal.tsx          # Accessible modal with focus trap
│       ├── Badge.tsx          # Status badge (success, failed, timeout, etc.)
│       ├── Loader.tsx         # Animated spinner
│       └── ErrorMessage.tsx   # Animated inline error messages
├── hooks/
│   ├── usePayment.ts         # Core payment lifecycle (submit, retry, reset)
│   ├── usePaymentForm.ts     # Form setup with Zod + card type detection
│   ├── useTransactions.ts    # Transaction CRUD with localStorage sync
│   └── useLocalStorage.ts    # Generic localStorage hook with SSR safety
├── store/
│   └── paymentStore.ts       # Zustand store for payment state + transactions
├── services/
│   └── paymentService.ts     # API call with AbortController timeout
├── schemas/
│   └── paymentSchema.ts      # Zod validation schema for the payment form
├── types/
│   └── payment.ts            # All TypeScript types and interfaces
├── utils/
│   ├── constants.ts           # App-wide configuration constants
│   ├── cardUtils.ts           # Card type detection, CVV length, last-4 extraction
│   ├── formatters.ts          # Card number, expiry, amount, timestamp formatting
│   ├── validators.ts          # Validation utility functions
│   └── timeout.ts             # AbortController factory + delay helper
└── lib/
    └── helpers.ts             # Transaction ID generation, error classification
```

### Design Principles

- **Separation of concerns** — No business logic inside JSX; all logic lives in hooks, services, and utils
- **Custom hooks** — Payment lifecycle, form management, and localStorage persistence are encapsulated as reusable hooks
- **Service layer** — API calls are isolated behind `paymentService.ts`, making it easy to swap the mock API for a real gateway
- **Validation layer** — Zod schema is the single source of truth for form validation; utility validators provide additional checks
- **Type safety** — Strict TypeScript mode enabled; zero `any` usage anywhere in the codebase
- **Reusable components** — Shared UI primitives (Loader, Badge, Modal, ErrorMessage) are generic and independent of business logic

---

## 🧪 Testing the Payment Flow

### Test Cards

| Card Type | Number | CVV |
|---|---|---|
| Visa | 4242 4242 4242 4242 | 123 |
| Mastercard | 5555 5555 5555 4444 | 123 |
| American Express | 3782 822463 10005 | 1234 |

### Step-by-Step

1. Enter a cardholder name (e.g. "John Doe")
2. Type a card number from the table above — watch the card preview update live
3. Enter a future expiry date (e.g. "12/28")
4. Enter the CVV
5. Select a currency (INR or USD) and enter an amount
6. Click **"Pay Securely"**
7. Wait ~2 seconds for the processing animation
8. View the result: success, failure (with reason), or timeout
9. On failure/timeout: click **"Retry Payment"** (up to 3 attempts)
10. Check the **Transaction History** panel on the right — click any entry for details

---

## 🎨 UI/UX Highlights

- **Dark mode** fintech dashboard theme with radial gradient mesh background
- **Glassmorphism** card preview with per-card-type gradient (blue for Visa, red/orange for MC, green for Amex)
- **Smooth animations** via Framer Motion (page transitions, 3D card hover, spring-based status screens)
- **Responsive design** tested from 375px (mobile) to 1440px (desktop)
- **Accessible**: semantic HTML, ARIA attributes, keyboard navigation, focus management in modals, screen-reader-friendly error messages
- **Premium feel**: elevated shadows, gradient borders, animated progress bars, micro-interactions on buttons and cards

---

## 📝 Assumptions

1. **Simulation only** — No real payment processing occurs. The mock API at `/api/pay` returns randomized responses (success, failure, or timeout) to simulate real-world behavior.

2. **No Luhn algorithm** — Card number validation checks format and length only (15 digits for Amex, 16 for Visa/MC). The Luhn checksum is intentionally omitted to keep the focus on the payment flow rather than card-number math.

3. **localStorage for persistence** — Transaction history is stored in `localStorage`. This is appropriate for a demo/simulation; a production system would use a server-side database.

4. **Co-located mock API** — The payment gateway is implemented as a Next.js API Route (`/api/pay`) within the same project. In a real application, this would be a separate backend service or a third-party gateway SDK.

5. **No authentication** — There is no login, session management, or user authentication. The app is open-access by design since it's a frontend simulation.

6. **Client-side idempotency** — Transaction IDs are generated on the client via `crypto.randomUUID()`. In production, idempotency keys would typically be validated server-side to prevent replay attacks.

7. **Single currency formatting** — Amount formatting uses `en-IN` locale for display. This works for both INR and USD in this demo but would need locale-aware formatting in a multi-region production app.

8. **Framer Motion for animations** — Used to achieve the premium, polished feel specified in the requirements. It adds ~40KB to the bundle but significantly improves perceived quality.

9. **Tailwind CSS v4** — The project uses Tailwind v4's `@import "tailwindcss"` syntax with auto content scanning. Some styling uses custom CSS classes and inline styles to ensure reliable rendering across the Tailwind v4 build pipeline.

10. **No external dependencies for payments** — As specified, no Stripe, Razorpay, PayPal, or other payment SDKs are used. The entire payment flow is self-contained.

---

## 🔮 What I Would Improve Given More Time

### Testing
- **Unit tests** for utility functions (`cardUtils.ts`, `formatters.ts`, `validators.ts`) using Jest
- **Component tests** for form validation behavior and status screen transitions using React Testing Library
- **Integration tests** for the full payment flow (form → API → status → history) with mocked API responses
- **E2E tests** with Playwright to validate the complete user journey across browsers

### Security Enhancements
- **Server-side validation** — Mirror the Zod schema on the API route to validate incoming payloads (currently the API only checks field existence)
- **Rate limiting** on the `/api/pay` endpoint to prevent abuse
- **CSRF protection** for the payment form submission
- **Input sanitization** to guard against XSS in cardholder name and other text fields
- **PCI DSS compliance patterns** — In a real app, card data should never touch the server; use tokenization (e.g., Stripe Elements)

### UX Improvements
- **Dark/light theme toggle** with system preference detection
- **Skeleton loading states** for the transaction history panel on initial load
- **Toast notifications** for payment results (in addition to the status screen)
- **Undo/clear** button for the form
- **Confetti animation** on successful payment for delight
- **Sound effects** (subtle click/success/error) as optional accessibility enhancement

### Feature Additions
- **Webhook simulation** — A mock webhook endpoint that sends payment confirmation after a delay
- **Email receipt** — Mock email notification with transaction summary
- **Export transactions** as CSV or PDF from the history panel
- **Analytics dashboard** with charts showing success rate, average amount, trends over time
- **Multi-step checkout** — Separate steps for card entry, review, and confirmation
- **Saved cards** — Allow users to save and reuse card details (stored in localStorage)

### Code Quality
- **Storybook** for component documentation and visual regression testing
- **Internationalization (i18n)** with `next-intl` for multi-language support
- **Error boundary** component for graceful crash recovery
- **Performance monitoring** with Web Vitals reporting
- **CI/CD pipeline** with GitHub Actions for automated linting, testing, and deployment
- **Husky + lint-staged** for pre-commit code quality checks

---

## 📄 License

MIT
