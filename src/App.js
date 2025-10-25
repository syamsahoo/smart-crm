/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🎯 APP COMPONENT - Main Application Router - Rakshith version
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Sets up routing for the entire application and implements
 *    protected routes to secure authenticated pages.
 *
 * 💡 WHY THIS COMPONENT?: In React, we need client-side routing to navigate
 *    between pages without refreshing the browser. This component defines
 *    all available routes and which components render for each URL.
 *
 * ⚙️ HOW IT WORKS:
 *    1. Router wraps entire app, enabling navigation
 *    2. Routes define URL patterns → Component mappings
 *    3. ProtectedRoute checks authentication before allowing access
 *    4. If not authenticated, user is redirected to login
 *
 * 🔒 SECURITY:
 *    • /login → Public (anyone can access)
 *    • /dashboard, /create-user, /edit-user → Protected (must login first)
 *    • ProtectedRoute reads Redux auth state to verify access
 *
 * 🔗 CONNECTED TO:
 *    • Redux Store (reads isAuthenticated)
 *    • All page components (Login, Dashboard, UserForm)
 * ═══════════════════════════════════════════════════════════════════════════
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';  // 🧭 Routing
import { useSelector } from 'react-redux';  // 🔌 Redux hook
import Login from './components/Login';  // 🔐 Login page
import Dashboard from './components/Dashboard';  // 📊 Dashboard page
import UserForm from './components/UserForm';  // 📝 Create/Edit user form

/*
 * ───────────────────────────────────────────────────────────────────────────
 * 🔒 PROTECTED ROUTE COMPONENT - Guards routes that require authentication
 * ───────────────────────────────────────────────────────────────────────────
 *
 * 🎯 PURPOSE: Wrapper component that checks if user is logged in before
 *    allowing access to protected pages.
 *
 * ⚙️ HOW IT WORKS:
 *    • Reads isAuthenticated from Redux store
 *    • If true → shows requested page (children)
 *    • If false → redirects to /login
 *
 * 💡 USAGE EXAMPLE:
 *    <ProtectedRoute>
 *      <Dashboard />
 *    </ProtectedRoute>
 *
 * 🎓 PATTERN: Higher-Order Component (HOC) / Wrapper Component
 * ───────────────────────────────────────────────────────────────────────────
 */
function ProtectedRoute({ children }) {
  // 🔍 Check authentication status from Redux store
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  // ✅ If authenticated → show the protected page
  // ❌ If NOT authenticated → redirect to login page
  return isAuthenticated ? children : <Navigate to="/login" replace />;

  // 💡 TIP: replace prop removes current page from browser history
  //    So hitting "back" won't bring you back to protected page
}

/*
 * ───────────────────────────────────────────────────────────────────────────
 * 🎯 MAIN APP COMPONENT - Defines all application routes
 * ───────────────────────────────────────────────────────────────────────────
 */
function App() {
  return (
    <Router>  {/* 🧭 Enables routing throughout the app */}
      <Routes>  {/* 📍 Container for all route definitions */}

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* 🔐 LOGIN ROUTE - Public (no authentication required) */}
        {/* ─────────────────────────────────────────────────────────────── */}
        <Route path="/login" element={<Login />} />

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* 📊 DASHBOARD ROUTE - Protected (requires login) */}
        {/* ─────────────────────────────────────────────────────────────── */}

        <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute> }/>

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* ➕ CREATE USER ROUTE - Protected (requires login) */}
        {/* ─────────────────────────────────────────────────────────────── */}
        {/*
         * 💡 NOTE: UserForm with NO userId param = CREATE MODE
         * Component detects this and shows empty form
         */}
        <Route path="/create-user" element={ <ProtectedRoute> <UserForm /> </ProtectedRoute> }/>

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* ✏️ EDIT USER ROUTE - Protected (requires login) */}
        {/* ─────────────────────────────────────────────────────────────── */}
        {/*
         * 💡 NOTE: UserForm WITH :userId param = EDIT MODE
         * Component extracts userId from URL and pre-fills form
         *
         * Example URL: /edit-user/123
         * useParams() will return: { userId: '123' }
         */}
        <Route path="/edit-user/:userId" element={  <ProtectedRoute> <UserForm />  </ProtectedRoute> }/>

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* 🏠 DEFAULT ROUTE - Redirect to login */}
        {/* ─────────────────────────────────────────────────────────────── */}
        {/*
         * When user visits root URL (/) → redirect to /login
         */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ─────────────────────────────────────────────────────────────── */}
        {/* ❓ CATCH-ALL ROUTE - Handle unknown URLs */}
        {/* ─────────────────────────────────────────────────────────────── */}
        {/*
         * If user types invalid URL → redirect to /login
         * Example: /random-page → goes to /login
         * This prevents "404 not found" errors
         */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </Router>
  );
}

export default App;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This File
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: Client-Side Routing
 *    • Traditional websites: clicking link → full page reload
 *    • React SPA: clicking link → just swaps components, no reload
 *    • Faster, smoother user experience
 *    • React Router handles URL changes and component rendering
 *
 * 🎓 CONCEPT 2: BrowserRouter (Router)
 *    • Enables routing throughout the app
 *    • Uses HTML5 History API (clean URLs like /dashboard)
 *    • Alternative: HashRouter uses /#/dashboard (older approach)
 *    • Must wrap entire app (or at least all routed components)
 *
 * 🎓 CONCEPT 3: Routes and Route
 *    • <Routes> is the container for all <Route> definitions
 *    • Each <Route> maps a URL path to a component
 *    • path="/dashboard" → shows Dashboard component when URL is /dashboard
 *    • element prop takes the component to render
 *
 * 🎓 CONCEPT 4: Dynamic Route Parameters
 *    • /edit-user/:userId → :userId is a dynamic parameter
 *    • Matches /edit-user/1, /edit-user/2, /edit-user/999, etc.
 *    • Component accesses via: useParams() hook → { userId: '1' }
 *    • Enables same component to handle different IDs
 *
 * 🎓 CONCEPT 5: Navigate Component
 *    • Programmatic redirect to different route
 *    • <Navigate to="/login" /> immediately redirects to /login
 *    • replace prop: removes current page from history
 *    • Without replace: user can hit back button to return
 *
 * 🎓 CONCEPT 6: Protected Routes Pattern
 *    • Common pattern: wrap protected pages in authentication check
 *    • ProtectedRoute reads Redux auth state
 *    • If logged in → renders children (the protected component)
 *    • If NOT logged in → redirects to login
 *    • Prevents unauthorized access to sensitive pages
 *
 * 🎓 CONCEPT 7: Nested Routes (Not used here, but good to know)
 *    • Routes can be nested inside other routes
 *    • Parent route can have <Outlet /> to render child routes
 *    • Useful for layouts (e.g., /dashboard/users, /dashboard/settings)
 *    • All share same dashboard layout
 *
 * 🎓 CONCEPT 8: Route Order Matters!
 *    • Routes are matched TOP to BOTTOM
 *    • Most specific routes should come FIRST
 *    • Catch-all route (*) should come LAST
 *    • Example: if * came first, it would match everything!
 *
 * 💡 PRO TIP: Install React Router DevTools browser extension!
 *    It shows you:
 *    • Current route and matched components
 *    • Route parameters
 *    • Navigation history
 *    • Helpful for debugging routing issues 🔍
 *
 * 🎯 ARCHITECTURAL DECISION: Why unified UserForm?
 *    • OLD: Separate /create-user and /edit-user components
 *    • NEW: ONE UserForm that detects mode via URL param
 *    • Benefits: Less code, single source of truth, easier maintenance
 *    • UserForm checks: userId exists? → EDIT mode : CREATE mode
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
