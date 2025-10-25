/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🔐 LOGIN COMPONENT - User Authentication Gateway
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: The entry point to our CRM! Users authenticate here before
 *    accessing the dashboard and user management features.
 *
 * 💡 WHY THIS COMPONENT?: Security! We need to verify user identity before
 *    allowing access to sensitive customer data.
 *
 * ⚙️ HOW IT WORKS:
 *    1. User enters username and password
 *    2. Form submission triggers API call (fake backend simulation)
 *    3. If credentials match, Redux stores auth token + user info
 *    4. User is automatically redirected to dashboard
 *    5. If credentials fail, error message is displayed
 *
 * 🔑 TEST CREDENTIALS:
 *    Username: admin
 *    Password: admin
 *
 * 🔗 CONNECTED TO:
 *    • Redux Store (authSlice)
 *    • Fake API (loginApi)
 *    • Dashboard (redirects after successful login)
 * ═══════════════════════════════════════════════════════════════════════════
 */

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';  // 🔌 Redux hooks
import { useNavigate } from 'react-router-dom';  // 🧭 Navigation hook
import { loginStart, loginSuccess, loginFailure } from '../redux/authSlice';  // 🔐 Auth actions
import { loginApi } from '../services/fakeApi';  // 📡 API call

function Login() {
  // ═══════════════════════════════════════════════════════════════════════════
  // 🎛️ STEP 1: LOCAL STATE - Store form input values
  // ═══════════════════════════════════════════════════════════════════════════

  // 👤 Username input (controlled component pattern)
  const [username, setUsername] = useState('');

  // 🔒 Password input (controlled component pattern)
  const [password, setPassword] = useState('');

  // 💡 WHY CONTROLLED COMPONENTS?: React manages form values in state,
  //    giving us full control over input validation and behavior!

  // ═══════════════════════════════════════════════════════════════════════════
  // 🔌 STEP 2: HOOKS SETUP - Connect to Redux & Router
  // ═══════════════════════════════════════════════════════════════════════════

  const dispatch = useDispatch();  // 📤 Send actions to Redux store
  const navigate = useNavigate();  // 🧭 Navigate between pages

  // 📊 Get loading and error states from Redux
  const { loading, error } = useSelector((state) => state.auth);

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎬 STEP 3: FORM SUBMISSION HANDLER - Process login attempt
  // ═══════════════════════════════════════════════════════════════════════════

  const handleSubmit = async (e) => {
    e.preventDefault();  // ⚠️ CRITICAL: Prevent page reload on form submit!

    // 🟡 STEP 1: Start loading state (shows "Logging in..." to user)
    dispatch(loginStart());

    try {
      // 📡 STEP 2: Call fake API to verify credentials
      const response = await loginApi(username, password);

      // ✅ STEP 3: SUCCESS! Store auth token + user info in Redux
      dispatch(loginSuccess(response));

      // 🧭 STEP 4: Redirect to dashboard
      navigate('/dashboard');

    } catch (err) {
      // ❌ STEP 3 (FAILED): Invalid credentials or API error
      dispatch(loginFailure(err.message));

      // 💡 TIP: Error message automatically displays in UI (see line 83)
    }
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎨 STEP 4: RENDER UI - Display the login form
  // ═══════════════════════════════════════════════════════════════════════════

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* 📋 HEADER SECTION - Title and subtitle */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        <h1 style={styles.title}>Smart CRM Login</h1>
        <p style={styles.subtitle}>Please login with your credentials</p>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* 💡 HINT BOX - Shows test credentials for easy access */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        <div style={styles.hint}>
          <p>Username: admin</p>
          <p>Password: admin</p>
        </div>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* 📝 LOGIN FORM - Username + Password inputs */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        <form onSubmit={handleSubmit} style={styles.form}>

          {/* 👤 USERNAME INPUT */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              value={username}  // 🔗 Controlled by React state
              onChange={(e) => setUsername(e.target.value)}  // ✏️ Update state on change
              placeholder="Enter username"
              style={styles.input}
              required  // ⚠️ Browser validation: can't submit empty
            />
          </div>

          {/* 🔒 PASSWORD INPUT */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"  // 🔒 Hides input characters
              value={password}  // 🔗 Controlled by React state
              onChange={(e) => setPassword(e.target.value)}  // ✏️ Update state on change
              placeholder="Enter password"
              style={styles.input}
              required  // ⚠️ Browser validation: can't submit empty
            />
          </div>

          {/* ─────────────────────────────────────────────────────────────────── */}
          {/* ❌ ERROR MESSAGE - Shows only when login fails */}
          {/* ─────────────────────────────────────────────────────────────────── */}
          {error && <div style={styles.error}>{error}</div>}

          {/* ─────────────────────────────────────────────────────────────────── */}
          {/* 🚀 SUBMIT BUTTON - Triggers login attempt */}
          {/* ─────────────────────────────────────────────────────────────────── */}
          <button
            type="submit"
            style={styles.button}
            disabled={loading}  // ⚠️ Prevent double-submission while loading
          >
            {loading ? 'Logging in...' : 'Login'}  {/* 🔄 Dynamic text */}
          </button>

        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 INLINE STYLES - Component styling (CSS-in-JS approach)
// ═══════════════════════════════════════════════════════════════════════════
const styles = {
  // 📦 Outer container - centers the login box
  container: {
    display: 'flex',
    justifyContent: 'center',  // ↔️ Horizontally center
    alignItems: 'center',  // ⬆️ Vertically center
    minHeight: '100vh',  // 📏 Full viewport height
    backgroundColor: '#f5f5f5',  // 🎨 Light gray background
  },

  // 📋 Login box - the white card containing the form
  loginBox: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '8px',  // ⭕ Rounded corners
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',  // ✨ Subtle shadow
    width: '100%',
    maxWidth: '400px',  // 📏 Limit width on large screens
  },

  // 📝 Title
  title: {
    margin: '0 0 10px 0',
    color: '#333',
    textAlign: 'center',
  },

  // 📝 Subtitle
  subtitle: {
    margin: '0 0 20px 0',
    color: '#666',  // 🌫️ Gray text
    textAlign: 'center',
    fontSize: '14px',
  },

  // 💡 Hint box - shows test credentials
  hint: {
    backgroundColor: '#e3f2fd',  // 🔵 Light blue background
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px',
    fontSize: '12px',
    color: '#1976d2',  // 🔵 Blue text
  },

  // 📝 Form container
  form: {
    display: 'flex',
    flexDirection: 'column',  // ⬇️ Stack inputs vertically
  },

  // 📦 Form group - wraps label + input
  formGroup: {
    marginBottom: '20px',
  },

  // 🏷️ Input label
  label: {
    display: 'block',
    marginBottom: '5px',
    color: '#333',
    fontSize: '14px',
    fontWeight: '500',  // ✨ Slightly bold
  },

  // ✏️ Text/password input
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',  // 🌫️ Light gray border
    borderRadius: '4px',
    fontSize: '14px',
    boxSizing: 'border-box',  // ⚠️ Include padding in width calculation

    // 💡 TIP: Without box-sizing, padding would push input beyond 100% width!
  },

  // 🚀 Submit button
  button: {
    padding: '12px',
    backgroundColor: '#1976d2',  // 🔵 Blue background
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',  // 👆 Show pointer on hover
    transition: 'background-color 0.3s',  // ✨ Smooth color change

    // 💡 TIP: When disabled, cursor will automatically change to 'not-allowed'
  },

  // ❌ Error message box
  error: {
    backgroundColor: '#ffebee',  // 🔴 Light red background
    color: '#c62828',  // 🔴 Dark red text
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '15px',
    fontSize: '14px',
  },
};

export default Login;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This Component
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: Controlled Components
 *    • Form inputs are "controlled" by React state
 *    • value={username} makes React the "single source of truth"
 *    • onChange updates state on every keystroke
 *    • Gives us full control over validation and formatting
 *
 * 🎓 CONCEPT 2: useState Hook
 *    • Creates local state variables in functional components
 *    • Returns [value, setValue] pair
 *    • setValue triggers re-render with new value
 *    • Syntax: const [state, setState] = useState(initialValue)
 *
 * 🎓 CONCEPT 3: Form Submission
 *    • onSubmit event fires when user presses Enter or clicks Submit
 *    • e.preventDefault() stops page reload (CRITICAL!)
 *    • Without preventDefault, form would reload the page
 *
 * 🎓 CONCEPT 4: Async/Await Pattern
 *    • await pauses execution until Promise resolves
 *    • Cleaner syntax than .then().catch()
 *    • try/catch handles both success and failure cases
 *    • Makes asynchronous code look synchronous!
 *
 * 🎓 CONCEPT 5: Conditional Rendering
 *    • {error && <div>...</div>} only renders when error exists
 *    • JavaScript's && operator: if left is truthy, return right
 *    • If error is null/undefined/false, nothing renders
 *
 * 🎓 CONCEPT 6: Dynamic Button Text
 *    • {loading ? 'Logging in...' : 'Login'} = ternary operator
 *    • Shows different text based on loading state
 *    • Gives user feedback that action is in progress
 *
 * 🎓 CONCEPT 7: Disabled State
 *    • disabled={loading} prevents button click while loading
 *    • Prevents "double submission" bug (user clicks multiple times)
 *    • Browser automatically styles disabled buttons differently
 *
 * 🎓 CONCEPT 8: Redux Flow for Login
 *    • dispatch(loginStart) → sets loading:true, clears errors
 *    • dispatch(loginSuccess) → sets user, token, isAuthenticated:true
 *    • dispatch(loginFailure) → sets error message, loading:false
 *    • This pattern separates concerns and makes state predictable
 *
 * 💡 PRO TIP: Notice how we NEVER manipulate Redux state directly?
 *    We always use dispatch(action). This is the core principle of Redux!
 *
 * 🔒 SECURITY NOTE: This is a learning project with a fake API.
 *    In production, you'd:
 *    • Send credentials over HTTPS only
 *    • Hash passwords on backend
 *    • Store tokens securely (httpOnly cookies)
 *    • Implement rate limiting to prevent brute force attacks
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
