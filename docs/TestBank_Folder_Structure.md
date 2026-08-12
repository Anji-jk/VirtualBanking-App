# TestBank — Project Folder Structure

Companion to `TestBank_Project_Documentation.md` (Section 12: Technical Stack). Two separate apps — `backend/` (Node.js + Express + MySQL) and `frontend/` (React) — in one repo (monorepo), each independently runnable.

**Design principles behind this structure:**
- **Layered separation** — routes only wire up endpoints, controllers only handle HTTP request/response, services hold all business logic, models only define data shape. This means the loan-approval logic, EMI calculation, balance rules, etc. are all testable in isolation, without spinning up an HTTP server.
- **Feature-grouped, not type-scattered** — related files (e.g., everything about Loans) are easy to find together conceptually even though they live in layered folders, via consistent naming (`loan.*` across controllers/services/routes/validators).
- **Nothing business-critical lives in a controller.** A controller should be thin — parse the request, call a service, return the response. If you can't unit test a rule without mocking Express, it's in the wrong layer.

---

## Top-Level Layout

```
testbank/
├── backend/
├── frontend/
├── docs/                    ← project documentation lives here (both .md files from this conversation)
└── README.md
```

---

## Backend Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── db.config.js         # MySQL/Sequelize connection setup
│   │   ├── jwt.config.js        # JWT secret, expiry constants
│   │   ├── smtp.config.js       # Nodemailer/SMTP setup
│   │   └── multer.config.js     # KYC upload constraints (PDF/image, 100KB)
│   │
│   ├── models/
│   │   ├── customer.model.js
│   │   ├── account.model.js
│   │   ├── savingsAccount.model.js
│   │   ├── savingsTransaction.model.js
│   │   ├── loanType.model.js
│   │   ├── loanRequest.model.js
│   │   ├── loanAccount.model.js
│   │   ├── loanEmiSchedule.model.js
│   │   ├── refreshToken.model.js    # per the hybrid auth design doc
│   │   └── index.js                 # Sequelize init + associations
│   │
│   ├── routes/
│   │   ├── auth.routes.js           # /auth/register, /login, /refresh, /logout, /forgot-password
│   │   ├── customer.routes.js       # /customer/profile
│   │   ├── savings.routes.js        # /savings/* (request account, deposit, withdraw, close)
│   │   ├── loan.routes.js           # /loan/* (request, pay-emi)
│   │   ├── manager.routes.js        # /manager/* (approval queues, oversight views)
│   │   ├── report.routes.js         # /report/generate
│   │   └── index.js                 # mounts all routers
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── customer.controller.js
│   │   ├── savings.controller.js
│   │   ├── loan.controller.js
│   │   ├── manager.controller.js
│   │   └── report.controller.js
│   │
│   ├── services/                    # <- all business logic lives here
│   │   ├── auth.service.js          # login, register, token issuance/refresh/revoke
│   │   ├── customer.service.js      # profile view/update
│   │   ├── savings.service.js       # deposit/withdraw rules, ₹5L cap, no-negative-balance
│   │   ├── loan.service.js          # loan request creation, EMI calculation, approval effects
│   │   ├── emi.service.js           # EMI schedule generation, payment processing, overdue flagging
│   │   ├── manager.service.js       # approval/rejection logic for all three queues (Section 5.5)
│   │   ├── report.service.js        # transaction querying + Excel generation
│   │   └── email.service.js         # all outbound email templates (approval, rejection, password, etc.)
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js       # verifies JWT, attaches req.user
│   │   ├── role.middleware.js       # requireRole('customer' | 'manager')
│   │   ├── ownership.middleware.js  # enforces "own account only" checks (Section 6 cross-cutting rule)
│   │   ├── upload.middleware.js     # multer wrapper for KYC uploads
│   │   ├── validate.middleware.js   # runs Joi schemas, formats validation errors
│   │   └── error.middleware.js      # centralized error handler (last middleware in chain)
│   │
│   ├── validators/                  # Joi schemas, one per request shape
│   │   ├── auth.validator.js        # register, login, reset-password payloads
│   │   ├── savings.validator.js     # deposit/withdraw amount rules
│   │   └── loan.validator.js        # loan request payload (type, amount, tenure)
│   │
│   ├── utils/
│   │   ├── password.util.js         # bcrypt hash/compare wrappers
│   │   ├── jwt.util.js              # sign/verify access token, generate refresh token
│   │   ├── emiCalculator.util.js    # amortization math (Section 5.4)
│   │   ├── excelGenerator.util.js   # exceljs report builder
│   │   └── apiResponse.util.js      # consistent { success, data, error } response shape
│   │
│   ├── app.js                       # Express app: middleware wiring, route mounting
│   └── server.js                    # entry point: starts HTTP server, loads config
│
├── uploads/
│   └── kyc/                         # local KYC file storage (Section 12 — gitignored, not in repo)
│
├── tests/
│   ├── unit/                        # service-layer tests, no HTTP involved
│   │   ├── loan.service.test.js
│   │   ├── savings.service.test.js
│   │   └── emiCalculator.util.test.js
│   └── integration/                 # Supertest — full request/response cycle
│       ├── auth.routes.test.js
│       └── loan.routes.test.js
│
├── .env.example
├── .env                              # gitignored
├── .gitignore
├── package.json
└── postman/
    └── TestBank.postman_collection.json   # exported collection for manual testing (Section 12)
```

**Why `services/` is separate from `controllers/`:** a controller like `loan.controller.js` should look roughly like:
```js
async function requestLoan(req, res, next) {
  try {
    const result = await loanService.createLoanRequest(req.user.id, req.body);
    res.status(201).json(apiResponse.success(result));
  } catch (err) {
    next(err);
  }
}
```
All the actual rules — "is this loan type active," "calculate EMI," "create the Pending request" — live in `loan.service.js`, where they can be unit-tested directly (`loanService.createLoanRequest(...)`) without needing Express, a real HTTP request, or a running server at all.
---
 
## Frontend Structure
 
```
frontend/
├── src/
│   ├── api/
│   │   ├── axiosClient.js           # base Axios instance, withCredentials for httpOnly cookies
│   │   ├── auth.api.js
│   │   ├── customer.api.js
│   │   ├── savings.api.js
│   │   ├── loan.api.js
│   │   ├── manager.api.js
│   │   └── report.api.js
│   │
│   ├── components/                  # only domain-specific components — MUI supplies the generic ones (Button, TextField, Dialog, Table, CircularProgress, Snackbar/Alert, etc.), so no custom common/ folder is needed for those
│   │   ├── common/
│   │   │   └── StatusBadge.jsx      # thin wrapper around MUI's Chip — maps Pending/Active/Closed/Rejected/Overdue to our own colors; the one "common" component actually worth writing, since MUI has no concept of our domain statuses
│   │   ├── layout/
│   │   │   ├── Navbar.jsx           # built with MUI AppBar/Toolbar — content differs by role, see below
│   │   │   ├── Footer.jsx
│   │   │   ├── Sidebar.jsx          # MUI Drawer — dashboard side nav (Manager especially — 3 queues + oversight)
│   │   │   ├── PublicLayout.jsx     # Navbar+Footer wrapper for Home/Login/Register (logged-out)
│   │   │   ├── CustomerLayout.jsx   # Navbar+Sidebar wrapper for all customer/* pages
│   │   │   └── ManagerLayout.jsx    # Navbar+Sidebar wrapper for all manager/* pages
│   │   ├── customer/
│   │   │   ├── AccountCard.jsx      # built on MUI Card
│   │   │   ├── TransactionList.jsx  # built on MUI Table/DataGrid
│   │   │   └── EmiScheduleTable.jsx # built on MUI Table/DataGrid
│   │   └── manager/
│   │       ├── ApprovalQueueTable.jsx   # built on MUI Table/DataGrid
│   │       └── CustomerSearchBar.jsx    # built on MUI TextField/Autocomplete
│   │
│   ├── pages/                       # route-level screens
│   │   ├── HomePage.jsx             # public landing page — shown before login
│   │   ├── NotFoundPage.jsx         # 404 fallback
│   │   ├── auth/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   └── ForgotPasswordPage.jsx
│   │   ├── customer/
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── SavingsAccountPage.jsx
│   │   │   ├── RequestLoanPage.jsx
│   │   │   ├── LoanAccountPage.jsx
│   │   │   └── ReportPage.jsx
│   │   └── manager/
│   │       ├── ManagerDashboardPage.jsx
│   │       ├── RegistrationQueuePage.jsx
│   │       ├── AccountLoanQueuePage.jsx
│   │       ├── ClosureQueuePage.jsx
│   │       └── CustomerOversightPage.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx          # current user, role, login/logout actions
│   │
│   ├── routes/
│   │   ├── AppRoutes.jsx            # top-level route table
│   │   └── ProtectedRoute.jsx       # role-based route guard (customer vs manager)
│   │
│   ├── theme/
│   │   └── theme.js                 # MUI createTheme() — palette, typography, component overrides
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   └── useFetch.js
│   │
│   ├── utils/
│   │   ├── formatCurrency.js
│   │   └── formatDate.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── .env.example
├── .env                              # gitignored
└── package.json
```
 
**Why `pages/` is split by role (`customer/` vs `manager/`):** the Customer and Manager experiences are functionally distinct products sharing one codebase (per Section 1/3 — different roles, different permitted actions). Keeping them physically separated avoids one screen accidentally importing something scoped to the other role, and makes `ProtectedRoute.jsx` straightforward to reason about.
 
**Why there's almost no `common/` folder:** with MUI in place, loading states use `CircularProgress`/`Skeleton`, notifications use `Snackbar`+`Alert`, forms use `TextField`/`Select`/`Autocomplete`, dialogs use `Dialog`, and tabular data uses `Table` or `DataGrid` — all directly from `@mui/material` (and `@mui/x-data-grid` for the heavier tables like transaction history and approval queues). The only thing worth a custom wrapper is `StatusBadge`, since "Overdue" or "Pending" isn't a concept MUI knows about — everything else is themed MUI, used directly.
 
**Why three separate Layout wrappers instead of one shared Navbar everywhere:** the Navbar/Sidebar content is genuinely different per audience — a logged-out visitor sees "Login / Register," a Customer sees "Dashboard / Profile / Report / Logout," a Manager sees the three approval queues plus oversight search. Rather than one `Navbar.jsx` full of `if (role === ...)` branching, each Layout composes `Navbar`+`Sidebar`+`Footer` for its own audience and wraps its own route group:
```jsx
// AppRoutes.jsx (sketch)
<Route element={<PublicLayout />}>
  <Route path="/" element={<HomePage />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />
</Route>
 
<Route element={<ProtectedRoute role="customer"><CustomerLayout /></ProtectedRoute>}>
  <Route path="/dashboard" element={<DashboardPage />} />
  {/* ...other customer/* pages */}
</Route>
 
<Route element={<ProtectedRoute role="manager"><ManagerLayout /></ProtectedRoute>}>
  <Route path="/manager" element={<ManagerDashboardPage />} />
  {/* ...other manager/* pages */}
</Route>
 
<Route path="*" element={<NotFoundPage />} />
```
 
---
 
## What Goes Where — Quick Cross-Reference to Requirements
 
| Requirement (doc section) | Backend location |
| --- | --- |
| Registration + approval (5.1, 5.5a) | `auth.service.js`, `manager.service.js` |
| Profile management (5.2) | `customer.service.js` |
| Savings deposit/withdraw, ₹5L cap (5.3) | `savings.service.js` |
| Loan request, EMI schedule, payment (5.4) | `loan.service.js`, `emi.service.js`, `emiCalculator.util.js` |
| Manager approval queues (5.5) | `manager.service.js`, `manager.routes.js` |
| Manager oversight, read-only (5.6) | `manager.service.js` (read-only methods only) |
| Excel report (5.7) | `report.service.js`, `excelGenerator.util.js` |
| JWT + refresh token auth (Section 8, auth design doc) | `auth.service.js`, `jwt.util.js`, `refreshToken.model.js`, `auth.middleware.js` |
| Server-side ownership enforcement (Section 6 cross-cutting rule) | `ownership.middleware.js` |
 