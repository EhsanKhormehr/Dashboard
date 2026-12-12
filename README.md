# DashStack 🛍️

**DashStack** is a full-stack e-commerce application with a customer-facing storefront, an administration dashboard, and a customer account area. It is built with Next.js App Router, React, TypeScript, PostgreSQL, and Prisma.

The project brings product and content management, cart and checkout flows, order operations, customer support, and account management together in one application.

------------------------------------------------------------------------

## 📚 Table of Contents

-   [✨ Features](#features)
    -   [🛒 Storefront](#storefront)
    -   [🛒 Shopping Cart and Checkout](#shopping-cart-and-checkout)
    -   [👤 Customer Account](#customer-account)
    -   [🛠️ Admin Dashboard](#admin-dashboard)
    -   [🔐 Authentication and Access Control](#authentication-and-access-control)
-   [⚙️ Technology Stack](#technology-stack)
-   [🗂️ Project Structure](#project-structure)
-   [🗄️ Database Overview](#database-overview)
-   [🚀 Getting Started](#getting-started)
-   [🔑 Environment Variables](#environment-variables)
-   [🧬 Database Setup](#database-setup)
-   [💻 Available Scripts](#available-scripts)
-   [🧭 Application Routes](#application-routes)
-   [📝 Important Implementation Notes](#important-implementation-notes)
-   [🚧 Current Scope and Limitations](#current-scope-and-limitations)

------------------------------------------------------------------------

## ✨ Features

### 🛒 Storefront

-   Dynamic homepage sections powered by database content:
    -   Hero slider banners
    -   Promotional banners
    -   Product categories
    -   Featured brands
    -   New arrivals
    -   Best-selling products based on order items from paid orders
    -   Top-rated products based on approved product reviews
-   Product catalogue with:
    -   Search by product name
    -   Category and brand filters
    -   Minimum and maximum price filters
    -   In-stock filter
    -   Sorting by newest, oldest, price ascending, and price descending
    -   Pagination
-   Product detail pages with category attributes, related products, product information, and customer reviews.
-   Product reviews with a 1--5 rating scale and moderation before public display.
-   Blog listing and article detail pages.
-   Blog category and tag pages.
-   Blog comments with moderation.
-   Database-driven header navigation with menus and submenus.

### 🛒 Shopping Cart and Checkout

-   Persistent, user-specific shopping carts stored in PostgreSQL.
-   Add products to the cart, update quantities, and remove cart items.
-   Stock validation when adding items and placing an order.
-   Checkout using a saved customer address.
-   Standard and Express delivery options.
-   Fixed and percentage discount codes.
-   Discount validation for activation state, validity dates, and usage limits.
-   Server-side recalculation of subtotal, discount, shipping, and final total.
-   Transactional order creation, discount usage updates, and inventory reduction.
-   Order confirmation page after checkout.

### 👤 Customer Account

-   Account dashboard with order, purchase, and support-ticket summaries.
-   Recent orders and recently purchased products.
-   Order list with search/filtering and pagination.
-   Order detail pages with purchased items, delivery address, payment information, and order status history.
-   Order status timeline showing status changes, timestamps, notes, and the actor when available.
-   Address management:
    -   Add and edit addresses
    -   Delete addresses
    -   Set a default address
-   Profile management:
    -   Update personal information
    -   Change password
-   Support tickets:
    -   Create a ticket
    -   View ticket conversations
    -   Reply to an open ticket
    -   View ticket status

### 🛠️ Admin Dashboard

-   Dashboard overview with sales and order analytics.
-   Product management:
    -   Create, edit, list, search, filter, and delete products
    -   Manage product categories and category-specific attributes
    -   Manage brands
    -   Manage product stock
    -   Review and moderate product comments
-   Category management with configurable attributes and attribute types.
-   Brand management.
-   Discount-code management:
    -   Fixed-amount and percentage discounts
    -   Start and end dates
    -   Usage limits and usage counts
    -   Active/inactive controls
-   Order management:
    -   Search, filter, and paginate orders
    -   View order and customer details
    -   Update order and payment statuses
    -   Add or update a tracking code
    -   Add notes to status changes
    -   View the order status history
-   Customer management:
    -   Search and filter users
    -   Filter by role and account status
    -   Paginate the user list
    -   View customer details, orders, tickets, and addresses
    -   Change user roles
    -   Ban and unban customer accounts
-   Support-ticket management:
    -   View and filter tickets
    -   Reply to customers
    -   Open and close tickets
-   Blog management:
    -   Create, edit, list, and delete articles
    -   Manage draft, published, and archived states
    -   Manage blog tags
    -   Use categories derived from existing blog records
    -   Review and moderate blog comments
-   Menu management with nested submenus.
-   Banner management:
    -   Create, edit, and delete banners
    -   Manage Hero and Promo banner types
    -   Set destination links and display order
    -   Activate or deactivate banners
-   Team management with create, edit, and delete operations.
-   To-Do management with task creation, deletion, completion, reopening, and favorites.
-   Admin profile management.

### 🎨 Interface and User Experience

-   Responsive storefront, customer account, and admin dashboard layouts.
-   Shared loading and skeleton states for key routes and data-heavy pages.
-   Light, dark, and system theme support.
-   Toast notifications for user feedback during application actions.

### 🔐 Authentication and Access Control

-   User registration, login, logout, and current-user lookup.
-   Role-based access for `USER` and `ADMIN`.
-   Password hashing with bcrypt.
-   Database-backed sessions with hashed session tokens.
-   HTTP-only session cookies with a seven-day expiry.
-   Login and signup rate limiting.
-   Same-origin checks on authentication endpoints.
-   Banned users are prevented from accessing authenticated features; active sessions are removed when an account is banned.
-   Server-side authorization checks for customer and admin operations.

------------------------------------------------------------------------

## ⚙️ Technology Stack

  Area                          Technologies
  ----------------------------- ---------------------------------------------
  Framework                     Next.js 16 (App Router)
  UI                            React 19, TypeScript
  Styling                       Tailwind CSS 4
  Database                      PostgreSQL
  ORM                           Prisma 7 with the PostgreSQL driver adapter
  Data fetching and mutations   TanStack React Query
  Forms and validation          React Hook Form, Zod
  Rich text editing             Tiptap
  Charts                        Recharts
  UI utilities                  Radix UI, Base UI, Lucide React
  Notifications                 Sonner
  Theme support                 next-themes
  Password hashing              bcrypt

------------------------------------------------------------------------

## 🗂️ Project Structure

The application uses a feature-based structure. Route files live in the Next.js App Router, while feature-specific UI, services, and types are grouped under `src/features`.

``` text
.
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── generated/
│   └── prisma/                 # Generated Prisma Client
├── public/                     # Static images, icons, and assets
└── src/
    ├── app/
    │   ├── (auth)/             # Login and signup
    │   ├── (blank)/            # Standalone pages, such as checkout success
    │   ├── (dashboard)/        # Admin dashboard routes
    │   ├── (shop)/             # Public storefront routes
    │   ├── (user-dashboard)/   # Customer account routes
    │   └── api/                # Authentication route handlers
    ├── components/
    │   ├── common/             # Shared components
    │   ├── layout/             # Storefront, admin, and account layouts
    │   └── ui/                 # Reusable UI primitives
    ├── config/                 # Navigation and sidebar configuration
    ├── features/
    │   ├── account/
    │   ├── auth/
    │   ├── dashboard/
    │   ├── shared/
    │   └── shop/
    ├── hooks/
    ├── lib/                    # Prisma client and shared utilities
    └── providers/              # React Query, theme, and UI providers
```

A typical feature keeps its related files together:

``` text
features/<area>/<feature>/
├── components/
├── services/
│   ├── actions.ts
│   ├── useMutation.ts
│   └── useQueries.ts
└── types/
```

Not every feature requires every directory or service file.

------------------------------------------------------------------------

## 🗄️ Database Overview

The Prisma schema defines the main application entities:

  ------------------------------------------------------------------------------------------------------------------
  Domain                              Models
  ----------------------------------- ------------------------------------------------------------------------------
  Catalogue                           `Product`, `Category`, `CategoryAttribute`, `ProductAttributeValue`, `Brand`

  Promotions                          `DiscountCode`, `Banner`

  Cart and orders                     `Cart`, `CartItem`, `Order`, `OrderItem`, `OrderStatusHistory`

  Users and access                    `User`, `Session`, `AuthRateLimit`, `Address`

  Support                             `Ticket`, `TicketMessage`

  Blog                                `Blog`, `BlogTag`, `BlogComment`

  Product feedback                    `ProductComment`

  Admin workspace                     `Team`, `Todo`

  Navigation                          `Menu`, `SubMenu`
  ------------------------------------------------------------------------------------------------------------------

Important enums include user roles, product attribute types, ticket categories and statuses, blog statuses, comment statuses, order statuses, payment statuses, payment methods, discount types, and banner types.

------------------------------------------------------------------------

## 🚀 Getting Started

### Prerequisites

-   Node.js 20.19 or later
-   npm
-   PostgreSQL
-   A PostgreSQL database for the project

### 1. Install dependencies

``` bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root. See [Environment Variables](#environment-variables).

### 3. Apply database migrations

Make sure the PostgreSQL database exists and the `DATABASE_URL` points to it, then run:

``` bash
npx prisma migrate dev
```

### 4. Generate the Prisma Client

``` bash
npx prisma generate
```

The Prisma generator writes the client to `generated/prisma`.

### 5. Start the development server

``` bash
npm run dev
```

Open <http://localhost:3000>.

------------------------------------------------------------------------

## 🔑 Environment Variables

Create a `.env` file in the project root:

``` env
# PostgreSQL connection string
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"

# Optional: expected origin for authentication same-origin checks
# In local development:
AUTH_ORIGIN="http://localhost:3000"
```

  --------------------------------------------------------------------------------------------------------------------------------------------------
  Variable                Required                Description
  ----------------------- ----------------------- --------------------------------------------------------------------------------------------------
  `DATABASE_URL`          Yes                     PostgreSQL connection string used by Prisma.

  `AUTH_ORIGIN`           No                      Expected application origin for authentication requests. If omitted, the request origin is used.
  --------------------------------------------------------------------------------------------------------------------------------------------------

🔒 Do not commit `.env` files or real database credentials.

------------------------------------------------------------------------

## 🧬 Database Setup

The project uses Prisma migrations stored in `prisma/migrations`.

For local development:

``` bash
npx prisma migrate dev
npx prisma generate
```

To inspect or edit development data:

``` bash
npx prisma studio
```

For deployment, apply committed migrations with:

``` bash
npx prisma migrate deploy
npx prisma generate
```

### Creating the first administrator

Newly registered accounts receive the `USER` role by default. There is no seed script that creates an administrator automatically.

To create the first administrator:

1.  Register an account through `/signup`.
2.  Run `npx prisma studio`.
3.  Open the `User` model and change that account's `role` from `USER` to `ADMIN`.

Keep administrator access restricted to trusted accounts.

------------------------------------------------------------------------

## 💻 Available Scripts

  Command           Description
  ----------------- ----------------------------------------------
  `npm run dev`     Starts the Next.js development server.
  `npm run build`   Creates a production build.
  `npm run start`   Starts the production server after building.

------------------------------------------------------------------------

## 🧭 Application Routes

### 🛒 Storefront

  Route                          Description
  ------------------------------ -----------------------------------------------------
  `/`                            Store homepage
  `/products`                    Product catalogue, filters, sorting, and pagination
  `/products/[slug]`             Product details and reviews
  `/blogs`                       Blog listing
  `/blogs/[slug]`                Blog article
  `/blogs/category/[category]`   Articles by category
  `/blogs/tag/[tag]`             Articles by tag
  `/cart`                        Customer shopping cart
  `/checkout`                    Checkout
  `/checkout/success`            Order confirmation

### Authentication

  Route                Description
  -------------------- -----------------------
  `/login`             Sign in
  `/signup`            Create an account
  `/api/auth/login`    Login endpoint
  `/api/auth/signup`   Signup endpoint
  `/api/auth/logout`   Logout endpoint
  `/api/auth/me`       Current-user endpoint

### 🛠️ Admin Dashboard

The admin area is available under `/dashboard`.

  Route                           Description
  ------------------------------- ------------------------------------
  `/dashboard`                    Dashboard overview
  `/dashboard/products`           Product management
  `/dashboard/categories`         Category management
  `/dashboard/brands`             Brand management
  `/dashboard/product-stock`      Stock management
  `/dashboard/product-comments`   Product review moderation
  `/dashboard/orders`             Order management and order history
  `/dashboard/discount-codes`     Discount-code management
  `/dashboard/banners`            Banner management
  `/dashboard/blogs`              Blog management
  `/dashboard/blog-tags`          Blog-tag management
  `/dashboard/blog-comments`      Blog-comment moderation
  `/dashboard/menus`              Menu and submenu management
  `/dashboard/users`              Customer management
  `/dashboard/tickets`            Support-ticket management
  `/dashboard/team`               Team management
  `/dashboard/todo`               Admin To-Do list

Additional create and edit pages are available from the relevant dashboard sections.

### 👤 Customer Account

The customer account area is available under `/account`.

  Route                     Description
  ------------------------- -----------------------------------
  `/account`                Account overview
  `/account/orders`         Customer orders
  `/account/orders/[id]`    Order details and status timeline
  `/account/addresses`      Address management
  `/account/profile`        Profile and password management
  `/account/tickets`        Support tickets
  `/account/tickets/new`    Create a support ticket
  `/account/tickets/[id]`   Ticket conversation

------------------------------------------------------------------------

## 📝 Important Implementation Notes

-   **Order creation is transactional.** Product stock is checked and decremented as part of order creation. Discount usage is also updated in the same transaction when a discount is applied.
-   **Discounts are validated on the server.** The checkout process recalculates the order subtotal and discount instead of trusting client-provided totals.
-   **Order status history is persisted.** Status changes store the previous and new status, timestamp, optional note, and the acting user when available.
-   **Order cancellation affects stock.** Cancelling an eligible order restores stock. Reopening a cancelled order attempts to reserve stock again.
-   **Customer data is scoped to the signed-in user.** Customer order, address, and ticket queries use the authenticated user's ID.
-   **Admin operations are protected server-side.** Admin actions verify the current user's role before accessing management operations.
-   **Images use public asset paths.** Place static assets in `public/` and reference them with paths such as `/banner-1.png`.

------------------------------------------------------------------------

## 🚧 Current Scope and Limitations

The current project is a feature-rich e-commerce application, but some integrations are intentionally not production implementations yet. Keep these limitations in mind before deployment:

-   **Payments are simulated.** The current checkout flow records a successful demo payment and generates a `DEMO-...` transaction identifier. No real payment gateway is connected. Do not use this payment flow to collect real payments.
-   **Shipping is configured locally.** Standard and Express delivery costs are defined in application constants. No external carrier or shipment provider is integrated.
-   **No persistent file-upload service is configured.** Image fields reference assets available under `public/`; the project does not currently provide cloud or server-side binary storage for uploaded files.
-   **Email workflows are not configured.** Email verification and password-reset flows are not implemented.
-   **Returns and refunds are not implemented.**
-   **Newsletter subscription is not connected to a backend service.**
-   **Wishlist and account settings are outside the current implemented scope.**
-   The project currently defines development, build, and start scripts; automated test and lint scripts are not configured in `package.json`.

Before deploying for real customers, connect a payment provider, configure production-grade shipping and image storage as needed, review the security configuration, and test the complete purchase flow against the production database.

------------------------------------------------------------------------

## 📄 License

No license file is currently included. Add a license before redistributing this project.
