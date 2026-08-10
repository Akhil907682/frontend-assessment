# Admin Dashboard

## Project Overview
This is a modern, responsive **Frontend Technical Assessment Admin Dashboard** built using:
- **Next.js** (App Router)
- **Material UI (MUI)**
- **Zustand** (State Management)
- **DummyJSON REST API**

It provides a secure administrative layout with data visualization, paging, search capabilities, category queries, and inline editor profiles.

---

## Features
- **Admin Login**: Mock authorization flow verifying credentials against the DummyJSON security endpoint.
- **Protected Dashboard**: Restricts page access using global auth tokens. Unauthenticated visits automatically redirect to the login page.
- **Users Management**: Tabular view of registered client profiles.
- **Users Search**: Debounced, case-insensitive multi-word client searches matching full name, email, phone, and company fields.
- **Users Pagination**: Server-side pagination offsets mapping limits and skips parameters.
- **Users Edit**: Inline editing of user details with API mocking (PUT request).
- **Users Delete**: Single-row profile delete operation with API mocking (DELETE request).
- **Products Listing**: Inventory catalog displaying product ratings, discounts, prices, categories, and brands in a responsive card grid.
- **Product Search**: Debounced search query checks matching title tags.
- **Category Filter**: Category filtering with dynamic metadata dropdown selectors.
- **Product Pagination**: Server-side pagination mapping catalog lists.
- **Product Details**: Dynmic route `/products/[id]` showing detailed specification sheets and preview picture galleries.
- **Responsive UI**: Handled through MUI grid structures and horizontal scrolling wrappers (`overflowX`) for a seamless layout across desktop, tablet, and mobile viewports.
- **Loading and Error States**: User friendly feedback alerts and progress status loaders on fetch operations.

---

## Admin Login Credentials

- **Username**: `emilys`
- **Password**: `emilyspass`

*Note: These are DummyJSON mock test credentials. There is no signup/registration flow implemented since this assessment uses DummyJSON's built-in authentication API.*

---

## API
The application integrates with the public **DummyJSON REST API** for:
- **Authentication**: `POST https://dummyjson.com/auth/login`
- **Users**: 
  - List: `GET https://dummyjson.com/users`
  - Search: `GET https://dummyjson.com/users/search?q={query}`
  - Single User: `GET https://dummyjson.com/users/{id}`
  - Update: `PUT https://dummyjson.com/users/{id}`
  - Delete: `DELETE https://dummyjson.com/users/{id}`
- **Products**: 
  - List: `GET https://dummyjson.com/products`
  - Search: `GET https://dummyjson.com/products/search?q={query}`
  - Categories: `GET https://dummyjson.com/products/categories`
  - Category Filter: `GET https://dummyjson.com/products/category/{category_slug}`
  - Single Product: `GET https://dummyjson.com/products/{id}`

---

## State Management: Why Zustand Was Chosen
Zustand was selected for global client state and async actions management due to:
1.  **Simplicity & Less Boilerplate**:
    Unlike Redux, which requires configuring stores, creating actions, writing slices, and mapping dispatchers, Zustand uses simple hooks to update and retrieve state directly. This drastically reduced the codebase complexity.
2.  **Small Package Footprint**:
    Zustand is extremely lightweight, keeping the bundle size small and optimal.
3.  **Built-in Async Actions**:
    Zustand handles asynchronous operations (like standard Axios API calls) natively inside store actions, keeping component files clean and readable.
4.  **Suitability for Small-to-Medium Apps**:
    Provides clean, decoupled, global state management perfectly scaled for this admin dashboard task without adding architectural bloat.

---
## Environment Variables

No environment variables are required for this project.

The application uses the public DummyJSON API directly, so no API keys or `.env` configuration is needed.

## How to Run

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Open the Local Application
Navigate to:
[http://localhost:3000](http://localhost:3000)

---

## Testing Flow

Evaluate the assessment in the following order:
1.  **Login**: Access [http://localhost:3000](http://localhost:3000) and log in using the credentials `emilys` / `emilyspass`. Attempt an invalid login first to verify the error alert state.
2.  **Dashboard**: Verify success routing to the dashboard view.
3.  **Users List**: Navigate to `/users` to load the client table.
4.  **Search & Pagination**: Enter `"Michael Williams"` or search keywords to verify the debounced search results. Change page pages and limit values.
5.  **Edit & Delete**: Click **Edit** on a user row, modify details in the dialog, save, and confirm updates. Click **Delete** and accept the confirm dialog.
6.  **Products Grid**: Select `/products` from the navigation bar to load the catalog card grid.
7.  **Search, Category Filter, and Pagination**: Verify filtering by categories dropdown, entering search queries, and changing pages.
8.  **Product Details**: Click on a product card or **View Details** to load the `/products/[id]` dynamic specifications and gallery view.
9.  **Logout**: Click the **Logout** button on the navigation bar.
10. **Auth Guards**: Manually attempt to navigate to `/dashboard`, `/users`, or `/products` and verify that access is blocked, automatically redirecting you back to `/`.

---

## Build Verification

To verify typescript safety, linter configurations, and production build optimization:

### Run Linter Checks
```bash
npm run lint
```

### Run Production Build
```bash
npm run build
```
