# Role-Based SaaS Billing Portal

This is a full-stack MERN application for a Role-Based SaaS Billing Portal.

## Features

### Roles and Access
- **Admin**: Manage subscription plans (CRUD), view all subscribers, view revenue overview metrics.
- **Manager**: View team members' subscriptions and usage metrics.
- **User**: View current plan, see billing history, download invoices (PDF), upgrade/downgrade plans.

### Tech Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT Auth, PDFKit for Invoices.
- **Frontend**: React, Vite, React Router, Recharts for Usage Metrics, Context API for state management.
- **Styling**: Custom highly aesthetic Vanilla CSS with glassmorphism and modern UI elements.

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables. Create a `.env` file in the `backend` directory (one is already created for you in this workspace) with the following:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/saas-billing
   JWT_SECRET=supersecretjwtkey123
   STRIPE_SECRET_KEY=sk_test_mock_stripe_key
   NODE_ENV=development
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   # or
   node server.js
   ```

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Usage

1. Open your browser to `http://localhost:5173`.
2. Register a new account. By default, it will be a User. (You can change roles directly in MongoDB for testing Admin/Manager or use specialized registration endpoints).
3. Log in to view your dashboard.
4. If Admin, navigate to "Plans" to create the initial subscription tiers.
