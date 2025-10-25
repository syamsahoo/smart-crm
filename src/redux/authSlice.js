/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🔐 AUTH SLICE - Authentication State Management
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Manages user authentication state (login/logout) across the app
 *
 * 💡 WHY REDUX?: We need to share login state between MANY components
 *    (Login, Dashboard, ProtectedRoute, etc.). Redux gives us ONE central
 *    source of truth for authentication!
 *
 * ⚙️ HOW IT WORKS:
 *    1. User logs in → dispatch(loginSuccess) → stores user + token
 *    2. All components can read auth state via useSelector
 *    3. ProtectedRoute checks isAuthenticated to allow/deny access
 *    4. User logs out → dispatch(logout) → clears all auth data
 *
 * 🎓 REDUX TOOLKIT: We use createSlice which gives us:
 *    • Automatic action creators
 *    • Immer for "mutating" state safely
 *    • Less boilerplate code than classic Redux
 *
 * 🔗 CONNECTED TO:
 *    • Login component (dispatches login actions)
 *    • Dashboard component (dispatches logout action)
 *    • ProtectedRoute (reads isAuthenticated)
 *    • All components that need to know who's logged in
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { createSlice } from '@reduxjs/toolkit';

// ═══════════════════════════════════════════════════════════════════════════
// 🎬 INITIAL STATE - How auth state looks when app first loads
// ═══════════════════════════════════════════════════════════════════════════
const initialState = {
  isAuthenticated: false,  // 🔒 Is user logged in? (Boolean)
  user: null,              // 👤 User information object (null when logged out)
  token: null,             // 🔑 JWT token for API calls (null when logged out)
  loading: false,          // ⏳ Is login in progress? (Shows loading spinner)
  error: null              // ❌ Error message if login fails (null when no error)
};

// 💡 TIP: This initialState represents a "logged out" state. When user logs
//    in successfully, isAuthenticated becomes true, user and token get filled!

// ═══════════════════════════════════════════════════════════════════════════
// 🏭 CREATE AUTH SLICE - Defines state, actions, and reducers
// ═══════════════════════════════════════════════════════════════════════════
const authSlice = createSlice({
  name: 'auth',  // 🏷️ Name of this slice (used in Redux DevTools)
  initialState,  // 🎬 Starting state
  reducers: {    // 🎯 Actions that can modify this state

    /*
     * ───────────────────────────────────────────────────────────────────────
     * 🟡 LOGIN START - User clicked login button, API call in progress
     * ───────────────────────────────────────────────────────────────────────
     * When to dispatch: Right when login form is submitted
     * What it does: Sets loading=true, clears any previous errors
     * UI effect: Shows "Logging in..." on button, disables form
     */
    loginStart: (state) => {
      state.loading = true;   // ⏳ Start loading spinner
      state.error = null;     // 🧹 Clear any previous error messages
    },

    /*
     * ───────────────────────────────────────────────────────────────────────
     * ✅ LOGIN SUCCESS - API returned valid credentials, user is now logged in
     * ───────────────────────────────────────────────────────────────────────
     * When to dispatch: After fake API confirms username/password are correct
     * What it does: Stores user data, token, marks user as authenticated
     * UI effect: Redirects to dashboard, shows welcome message
     */
    loginSuccess: (state, action) => {
      state.loading = false;            // ⏳ Stop loading spinner
      state.isAuthenticated = true;     // 🔓 User is now logged in!
      state.user = action.payload.user; // 👤 Store user info (username, role, etc.)
      state.token = action.payload.token; // 🔑 Store auth token
      state.error = null;               // 🧹 Clear any error messages

      // 💡 TIP: action.payload contains the data returned from loginApi()
      //    It should have structure: { user: {...}, token: '...' }
    },

    /*
     * ───────────────────────────────────────────────────────────────────────
     * ❌ LOGIN FAILURE - API rejected credentials, login failed
     * ───────────────────────────────────────────────────────────────────────
     * When to dispatch: If username/password don't match in fake API
     * What it does: Stores error message, stops loading, stays logged out
     * UI effect: Shows red error message "Invalid username or password"
     */
    loginFailure: (state, action) => {
      state.loading = false;            // ⏳ Stop loading spinner
      state.isAuthenticated = false;    // 🔒 Stay logged out
      state.error = action.payload;     // ❌ Store error message to display

      // 💡 TIP: action.payload should be a string like "Invalid credentials"
    },

    /*
     * ───────────────────────────────────────────────────────────────────────
     * 🚪 LOGOUT - User clicked logout button, end session
     * ───────────────────────────────────────────────────────────────────────
     * When to dispatch: When user clicks "Logout" in Dashboard
     * What it does: Resets ALL auth state back to initial values
     * UI effect: Redirects to login page, clears all session data
     */
    logout: (state) => {
      state.isAuthenticated = false;  // 🔒 Mark as logged out
      state.user = null;              // 🧹 Clear user info
      state.token = null;             // 🧹 Clear auth token
      state.loading = false;          // 🧹 Reset loading state
      state.error = null;             // 🧹 Clear any errors

      // 💡 TIP: This returns state to exactly how it was when app first loaded
    }
  }
});

// ═══════════════════════════════════════════════════════════════════════════
// 📤 EXPORT ACTIONS - Make actions available to components
// ═══════════════════════════════════════════════════════════════════════════
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;

// 💡 TIP: Components import these and use like: dispatch(loginStart())

// ═══════════════════════════════════════════════════════════════════════════
// 📤 EXPORT REDUCER - Make reducer available to store
// ═══════════════════════════════════════════════════════════════════════════
export default authSlice.reducer;

// 💡 TIP: store.js imports this and adds it to the store

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This File
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: Redux Slice
 *    • A "slice" is one piece of the Redux store
 *    • Each slice manages ONE domain of your app (auth, users, posts, etc.)
 *    • Includes: state, actions, and reducers all in one file
 *    • Old Redux required separate files for each - Toolkit combines them!
 *
 * 🎓 CONCEPT 2: Immer "Mutations"
 *    • state.loading = true looks like mutation, but it's NOT!
 *    • Redux Toolkit uses Immer library under the hood
 *    • Immer converts these "mutations" to immutable updates
 *    • You write simple code, Immer handles immutability ✨
 *
 * 🎓 CONCEPT 3: Action Payload
 *    • action.payload contains the data sent with the action
 *    • dispatch(loginSuccess({user: {...}, token: '...'})) → action.payload = that object
 *    • Think of it like function arguments: calling function(data) → data is the payload
 *
 * 🎓 CONCEPT 4: Reducer Pattern
 *    • Reducers are functions that take (currentState, action) → newState
 *    • They NEVER modify state directly (Immer does this safely for us)
 *    • They're "pure functions" - same inputs always give same output
 *    • No API calls, no side effects, just state transformations
 *
 * 🎓 CONCEPT 5: Start/Success/Failure Pattern
 *    • Common pattern for async operations
 *    • START: Begin loading, clear errors
 *    • SUCCESS: Stop loading, save data
 *    • FAILURE: Stop loading, save error
 *    • This pattern gives us loading states and error handling
 *
 * 🎓 CONCEPT 6: Single Source of Truth
 *    • ALL components read auth from ONE place: Redux store
 *    • No more prop drilling (passing props through 10 components!)
 *    • No more useState in multiple places causing sync issues
 *    • Change state here → ALL components update instantly
 *
 * 💡 PRO TIP: Use Redux DevTools extension in Chrome/Firefox!
 *    You can see every action dispatched, state changes, and even
 *    "time travel" backwards through actions. It's incredibly helpful! 🕰️
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
