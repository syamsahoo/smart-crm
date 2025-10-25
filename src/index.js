/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🚀 INDEX.JS - Application Entry Point
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: The first JavaScript file that runs when the app loads.
 *    Sets up React, Redux, and renders the entire application.
 *
 * 💡 WHY THIS FILE?: Every React app needs an entry point that:
 *    1. Imports React and ReactDOM
 *    2. Wraps app with necessary providers (Redux, Router, etc.)
 *    3. Renders the app into the HTML DOM
 *
 * ⚙️ HOW IT WORKS:
 *    1. Finds the <div id="root"> in public/index.html
 *    2. Creates a React root attached to that div
 *    3. Wraps <App> with <Provider> to enable Redux
 *    4. Renders the wrapped app into the root
 *
 * 🔗 CONNECTED TO:
 *    • public/index.html (contains <div id="root">)
 *    • Redux store (makes it available to all components)
 *    • App component (main application component)
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 📦 IMPORTS - Everything we need to start the app
// ═══════════════════════════════════════════════════════════════════════════

import React from 'react';  // ⚛️ React library
import ReactDOM from 'react-dom/client';  // 🎨 React DOM renderer (React 18+)
import './index.css';  // 🎨 Global styles
import App from './App';  // 🎯 Main app component
import reportWebVitals from './reportWebVitals';  // 📊 Performance monitoring
import { Provider } from 'react-redux';  // 🔌 Redux Provider (connects store to React)
import store from './redux/store';  // 🏪 Redux store

// ═══════════════════════════════════════════════════════════════════════════
// 🎬 CREATE ROOT - Attach React to the DOM
// ═══════════════════════════════════════════════════════════════════════════

// 🔍 Find the <div id="root"> in public/index.html
// 🎨 Create a React 18+ root (new API!)
const root = ReactDOM.createRoot(document.getElementById('root'));

// 💡 TIP: React 18 uses createRoot instead of older ReactDOM.render
//    Benefits: Enables concurrent features, automatic batching, and more!

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 RENDER APP - Display the application
// ═══════════════════════════════════════════════════════════════════════════

root.render(
  <React.StrictMode>  {/* 🔍 Helps find potential problems in development */}

    {/* ─────────────────────────────────────────────────────────────────── */}
    {/* 🔌 REDUX PROVIDER - Makes store available to all components */}
    {/* ─────────────────────────────────────────────────────────────────── */}
    {/*
     * 💡 WHAT PROVIDER DOES:
     *    • Wraps entire app
     *    • Makes Redux store available via useSelector/useDispatch
     *    • All child components can access Redux state
     *    • This is "dependency injection" pattern
     *
     * ⚠️ IMPORTANT: Provider MUST wrap App for Redux to work!
     */}
    <Provider store={store}>
      <App />  {/* 🎯 Main application component */}
    </Provider>

  </React.StrictMode>
);

// ═══════════════════════════════════════════════════════════════════════════
// 📊 PERFORMANCE MONITORING (Optional)
// ═══════════════════════════════════════════════════════════════════════════

/*
 * 💡 WHAT IS reportWebVitals?:
 *    • Measures app performance (load time, interaction latency, etc.)
 *    • Based on Google's Core Web Vitals metrics
 *    • Helps identify performance bottlenecks
 *
 * 🎯 HOW TO USE:
 *    • reportWebVitals() → Does nothing (default)
 *    • reportWebVitals(console.log) → Logs metrics to console
 *    • reportWebVitals(sendToAnalytics) → Sends to analytics service
 *
 * 📊 METRICS TRACKED:
 *    • CLS (Cumulative Layout Shift) → Visual stability
 *    • FID (First Input Delay) → Interactivity
 *    • FCP (First Contentful Paint) → Load speed
 *    • LCP (Largest Contentful Paint) → Loading performance
 *    • TTFB (Time to First Byte) → Server response time
 */
reportWebVitals();

// 💡 TIP: To see metrics, change to: reportWebVitals(console.log)

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This File
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: React 18 createRoot API
 *    • NEW: ReactDOM.createRoot(element).render(<App />)
 *    • OLD: ReactDOM.render(<App />, element)
 *    • Benefits of new API:
 *      - Enables concurrent rendering (React can pause work)
 *      - Automatic batching (groups multiple state updates)
 *      - Transitions API for smoother UI updates
 *      - Better performance and user experience
 *
 * 🎓 CONCEPT 2: React.StrictMode
 *    • Development-only wrapper (removed in production build)
 *    • Helps find bugs by intentionally double-invoking functions
 *    • Checks for:
 *      - Unsafe lifecycle methods
 *      - Legacy APIs (findDOMNode, string refs)
 *      - Unexpected side effects
 *      - Deprecated features
 *    • Doesn't render any UI, just adds checks
 *
 * 🎓 CONCEPT 3: Redux Provider
 *    • HOC (Higher-Order Component) from react-redux
 *    • Makes store available to all child components
 *    • Uses React Context API under the hood
 *    • Without Provider, components can't access Redux!
 *    • Pattern: <Provider store={store}><App /></Provider>
 *
 * 🎓 CONCEPT 4: Application Bootstrap
 *    • Bootstrap = initialization process
 *    • Order matters:
 *      1. Import dependencies
 *      2. Create root
 *      3. Wrap with providers
 *      4. Render app
 *    • If Provider is outside StrictMode → no strict checks on Provider
 *    • If Provider is inside StrictMode → strict checks apply
 *
 * 🎓 CONCEPT 5: document.getElementById('root')
 *    • Vanilla JavaScript DOM API
 *    • Finds element with id="root" in HTML
 *    • This is where React takes over
 *    • Everything inside <div id="root"> is managed by React
 *    • HTML before: <div id="root"></div> (empty)
 *    • HTML after: <div id="root"><entire app></div> (full app!)
 *
 * 🎓 CONCEPT 6: Why Separate index.js and App.js?
 *    • index.js: Setup and providers (runs once)
 *    • App.js: Application logic (can hot-reload)
 *    • Separation of concerns:
 *      - Bootstrap logic vs. app logic
 *      - Configuration vs. implementation
 *    • Easier testing: can test App without bootstrap
 *
 * 🎓 CONCEPT 7: Global Styles (index.css)
 *    • Imported in index.js (applies to entire app)
 *    • Usually contains:
 *      - CSS reset (normalize styles across browsers)
 *      - Global typography
 *      - Utility classes
 *    • Component-specific styles go in component files
 *
 * 🎓 CONCEPT 8: Development vs Production
 *    • This code runs in BOTH environments
 *    • Development: StrictMode active, dev tools available
 *    • Production: StrictMode removed, optimized bundle
 *    • npm run build creates production version
 *
 * 💡 PRO TIP: Want to add more providers?
 *    Wrap in order from outermost to innermost:
 *    <ReduxProvider>
 *      <RouterProvider>
 *        <ThemeProvider>
 *          <AuthProvider>
 *            <App />
 *          </AuthProvider>
 *        </ThemeProvider>
 *      </RouterProvider>
 *    </ReduxProvider>
 *
 * 🔍 DEBUGGING TIP: If Redux doesn't work, check:
 *    1. Is Provider wrapping App? ✅
 *    2. Is store prop passed to Provider? ✅
 *    3. Is store imported correctly? ✅
 *    4. Are you using useSelector/useDispatch inside Provider? ✅
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
