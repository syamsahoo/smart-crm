/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🏪 REDUX STORE - Central State Container
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Creates and configures the Redux store that holds ALL app state
 *
 * 💡 WHAT IS THE STORE?: Think of it as a JavaScript object containing your
 *    entire application state. It's like a database that lives in memory!
 *
 * ⚙️ STRUCTURE:
 *    {
 *      auth: {                    // ← From authSlice
 *        isAuthenticated: false,
 *        user: null,
 *        token: null,
 *        loading: false,
 *        error: null
 *      },
 *      users: {                   // ← From userSlice
 *        users: [...],
 *        loading: false,
 *        error: null
 *      }
 *    }
 *
 * 🎓 KEY CONCEPTS:
 *    • ONE store for entire app
 *    • Multiple slices combined into one store
 *    • All components can access via useSelector
 *    • All components can update via useDispatch
 *
 * 🔗 CONNECTED TO:
 *    • index.js (wraps entire app with Provider)
 *    • All components that use useSelector/useDispatch
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { configureStore } from '@reduxjs/toolkit';  // 🏭 Store factory
import authReducer from './authSlice';   // 🔐 Authentication reducer
import userReducer from './userSlice';   // 👥 User data reducer

// ═══════════════════════════════════════════════════════════════════════════
// 🏗️ CREATE THE STORE - Combine all slices into one store
// ═══════════════════════════════════════════════════════════════════════════
const store = configureStore({
  reducer: {
    auth: authReducer,   // 🔐 Manages: isAuthenticated, user, token
    users: userReducer   // 👥 Manages: users array, loading, error

    // 💡 ADD MORE SLICES HERE as your app grows:
    // products: productReducer,
    // cart: cartReducer,
    // notifications: notificationReducer,
    // etc...
  }
});

// 💡 TIP: The keys here (auth, users) become the state property names!
//    That's why we access state via: state.auth.user and state.users.users

export default store;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This File
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: configureStore
 *    • Redux Toolkit's simplified way to create a store
 *    • Automatically includes Redux DevTools support
 *    • Automatically adds good default middleware
 *    • Replaces older createStore + applyMiddleware pattern
 *
 * 🎓 CONCEPT 2: Root Reducer
 *    • configureStore automatically combines reducers for you
 *    • Each key becomes a top-level property in state
 *    • auth: authReducer means state.auth is managed by authReducer
 *    • users: userReducer means state.users is managed by userReducer
 *
 * 🎓 CONCEPT 3: Accessing State
 *    • useSelector((state) => state.auth.user) → Gets current user
 *    • useSelector((state) => state.users.users) → Gets users array
 *    • useSelector((state) => state.auth.loading) → Gets loading state
 *    • The first part (auth, users) comes from this file!
 *
 * 🎓 CONCEPT 4: Single Source of Truth
 *    • Entire app state lives in ONE place: this store
 *    • Components don't store important data locally
 *    • State changes automatically sync across all components
 *    • Eliminates "out of sync" bugs common with local state
 *
 * 🎓 CONCEPT 5: Middleware (Under the Hood)
 *    • Middleware intercepts actions before they reach reducers
 *    • configureStore includes these by default:
 *      - Redux Thunk (for async actions)
 *      - Serializable check (warns about non-serializable data)
 *      - Immutability check (warns about mutations)
 *    • You don't need to configure these manually! ✨
 *
 * 🎓 CONCEPT 6: Redux DevTools
 *    • configureStore automatically enables Redux DevTools
 *    • Install browser extension to see:
 *      - Every action dispatched
 *      - State before/after each action
 *      - Time-travel debugging (undo actions!)
 *      - Action replay
 *    • Invaluable for debugging! 🔍
 *
 * 🎓 CONCEPT 7: Scaling the Store
 *    • As your app grows, add more slices:
 *      reducer: {
 *        auth: authReducer,
 *        users: userReducer,
 *        products: productReducer,    // ← New slice
 *        cart: cartReducer,            // ← New slice
 *        orders: orderReducer,         // ← New slice
 *      }
 *    • Each slice manages its own domain
 *    • Store grows organically with your app
 *
 * 🎓 CONCEPT 8: Provider Pattern (How Store Connects to React)
 *    • Store created here in store.js
 *    • Imported in index.js
 *    • Wrapped around <App> with <Provider store={store}>
 *    • All components inside can access store via hooks
 *    • This is called "dependency injection" pattern
 *
 * 💡 PRO TIP: Keep your store flat and normalized!
 *    BAD:  state.users.data[0].posts[0].comments[0].author
 *    GOOD: state.users.byId[userId], state.posts.byId[postId]
 *
 *    Deeply nested state is hard to update and slow to access.
 *    Normalized state (like a database) is faster and cleaner! 🚀
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
