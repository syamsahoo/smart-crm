/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📊 DASHBOARD COMPONENT - User Management Central Hub
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Main control center for viewing and managing all users
 *
 * 💡 WHY THIS COMPONENT?: This is the heart of our CRM! After login, users
 *    land here to see all customer records, create new ones, edit existing
 *    ones, or delete records they no longer need.
 *
 * ⚙️ HOW IT WORKS:
 *    1. Fetches user list from Redux store
 *    2. Displays users in a responsive grid layout
 *    3. Provides navigation to create/edit forms
 *    4. Handles delete operations with confirmation
 *    5. Shows welcome message with logged-in username
 *
 * 🔗 CONNECTED TO:
 *    • Redux Store (authSlice, userSlice)
 *    • UserCard component (displays individual users)
 *    • UserForm component (via navigation)
 *    • Fake API (for delete operations)
 * ═══════════════════════════════════════════════════════════════════════════
 */

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';  // 🔌 Redux hooks
import { useNavigate } from 'react-router-dom';  // 🧭 Navigation hook
import { logout } from '../redux/authSlice';  // 🔐 Logout action
import { deleteUserStart, deleteUserSuccess, deleteUserFailure } from '../redux/userSlice';  // 🗑️ Delete actions
import { deleteUserApi } from '../services/fakeApi';  // 📡 API call
import UserCard from './UserCard';  // 🃏 User display card

function Dashboard() {
  // ═══════════════════════════════════════════════════════════════════════════
  // 🔌 STEP 1: HOOKS SETUP - Connect to Redux & Router
  // ═══════════════════════════════════════════════════════════════════════════

  const dispatch = useDispatch();  // 📤 Send actions to Redux store
  const navigate = useNavigate();  // 🧭 Navigate between pages

  // ═══════════════════════════════════════════════════════════════════════════
  // 📊 STEP 2: FETCH DATA FROM REDUX - Get users and current user info
  // ═══════════════════════════════════════════════════════════════════════════

  // 👥 Get all users from Redux store
  const users = useSelector((state) => state.users.users);

  // 👤 Get currently logged-in user (for welcome message)
  const currentUser = useSelector((state) => state.auth.user);

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎬 STEP 3: ACTION HANDLERS - Functions that respond to user interactions
  // ═══════════════════════════════════════════════════════════════════════════

  /*
   * ───────────────────────────────────────────────────────────────────────────
   * 🚪 LOGOUT HANDLER - Clear session and return to login
   * ───────────────────────────────────────────────────────────────────────────
   */
  const handleLogout = () => {
    dispatch(logout());  // ✅ Clear auth state in Redux
    navigate('/login');  // 🧭 Redirect to login page
  };

  /*
   * ───────────────────────────────────────────────────────────────────────────
   * ➕ CREATE USER HANDLER - Navigate to create form
   * ───────────────────────────────────────────────────────────────────────────
   */
  const handleCreateUser = () => {
    navigate('/create-user');  // 🧭 Go to UserForm in CREATE mode
  };

  /*
   * ───────────────────────────────────────────────────────────────────────────
   * ✏️ EDIT USER HANDLER - Navigate to edit form with user ID
   * ───────────────────────────────────────────────────────────────────────────
   */
  const handleEditUser = (user) => {
    // 🧭 Navigate to UserForm in EDIT mode, passing user ID in URL
    navigate(`/edit-user/${user.id}`);

    // 💡 TIP: The UserForm component will detect this ID and switch to edit mode!
  };

  /*
   * ───────────────────────────────────────────────────────────────────────────
   * 🗑️ DELETE USER HANDLER - Remove user with confirmation
   * ───────────────────────────────────────────────────────────────────────────
   */
  const handleDeleteUser = async (userId) => {
    // ⚠️ SAFETY CHECK: Confirm before deleting (prevents accidental deletion!)
    if (window.confirm('Are you sure you want to delete this user?')) {

      // 🟡 STEP 1: Start loading state (shows user we're working on it)
      dispatch(deleteUserStart());

      try {
        // 📡 STEP 2: Call API to delete user from "backend"
        await deleteUserApi(userId);

        // ✅ STEP 3: SUCCESS! Remove user from Redux store
        dispatch(deleteUserSuccess(userId));

        // 🎉 Show success message
        alert('User deleted successfully!');

      } catch (err) {
        // ❌ STEP 3 (FAILED): Something went wrong
        dispatch(deleteUserFailure(err.message));
        alert('Failed to delete user. Please try again.');
      }
    }
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎨 STEP 4: RENDER UI - Display the dashboard
  // ═══════════════════════════════════════════════════════════════════════════

  return (
    <div style={styles.container}>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 📋 HEADER SECTION - Welcome message & logout button */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Smart CRM Dashboard</h1>
          <p style={styles.welcome}>
            Welcome, {currentUser?.username}!  {/* 👤 Show logged-in username */}
          </p>
        </div>
        <button onClick={handleLogout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 🎛️ ACTION BAR - Create new user button */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div style={styles.actionBar}>
        <h2 style={styles.subtitle}>User Management</h2>
        <button onClick={handleCreateUser} style={styles.createButton}>
          + Create New User
        </button>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 📊 USER COUNT - Shows total number of users */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div style={styles.userCount}>
        Total Users: {users.length}  {/* 🔢 Dynamic count */}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 🃏 USER GRID - Displays all users in responsive grid */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div style={styles.userGrid}>
        {users.map((user) => (
          <UserCard
            key={user.id}  // 🔑 Unique key for React (required for lists!)
            user={user}  // 👤 Pass user data to card
            onEdit={handleEditUser}  // ✏️ Pass edit handler
            onDelete={handleDeleteUser}  // 🗑️ Pass delete handler
          />
        ))}
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 🚫 EMPTY STATE - Show message when no users exist */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      {users.length === 0 && (
        <div style={styles.noUsers}>
          <p>No users found. Create your first user!</p>
        </div>
      )}

    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 INLINE STYLES - Component styling (CSS-in-JS approach)
// ═══════════════════════════════════════════════════════════════════════════
const styles = {
  // 📦 Main container
  container: {
    minHeight: '100vh',  // 📏 Full viewport height
    backgroundColor: '#f5f5f5',  // 🎨 Light gray background
    padding: '20px',
  },

  // 📋 Header section styles
  header: {
    backgroundColor: 'white',
    padding: '20px 30px',
    borderRadius: '8px',  // ⭕ Rounded corners
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',  // ✨ Subtle shadow
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',  // ↔️ Space items apart
    alignItems: 'center',  // ⬆️ Vertically center
  },

  // 📝 Title text
  title: {
    margin: '0 0 5px 0',
    color: '#1976d2',  // 🔵 Blue color
    fontSize: '28px',
  },

  // 👋 Welcome message
  welcome: {
    margin: 0,
    color: '#666',  // 🌫️ Gray text
    fontSize: '14px',
  },

  // 🚪 Logout button
  logoutButton: {
    padding: '10px 20px',
    backgroundColor: '#d32f2f',  // 🔴 Red background
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',  // 👆 Show pointer on hover
    transition: 'background-color 0.3s',  // ✨ Smooth color change
  },

  // 🎛️ Action bar container
  actionBar: {
    backgroundColor: 'white',
    padding: '20px 30px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // 📝 Subtitle
  subtitle: {
    margin: 0,
    color: '#333',
    fontSize: '20px',
  },

  // ➕ Create button
  createButton: {
    padding: '12px 24px',
    backgroundColor: '#4caf50',  // 🟢 Green background
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },

  // 📊 User count badge
  userCount: {
    backgroundColor: '#e3f2fd',  // 🔵 Light blue background
    padding: '10px 20px',
    borderRadius: '4px',
    marginBottom: '20px',
    color: '#1976d2',
    fontSize: '14px',
    fontWeight: '500',
  },

  // 🃏 User grid layout
  userGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',  // 📐 Responsive grid
    gap: '20px',  // ↔️ Space between cards

    // 💡 TIP: auto-fill creates as many columns as fit the screen!
    // Each column is minimum 300px wide, maximum 1 fraction of available space
  },

  // 🚫 Empty state message
  noUsers: {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '8px',
    textAlign: 'center',
    color: '#666',
  },
};

export default Dashboard;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This Component
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: useSelector Hook
 *    • Reads data FROM Redux store
 *    • Re-renders component when selected data changes
 *    • Syntax: useSelector((state) => state.sliceName.propertyName)
 *
 * 🎓 CONCEPT 2: useDispatch Hook
 *    • Sends actions TO Redux store
 *    • Updates state by dispatching actions
 *    • Syntax: dispatch(actionName(payload))
 *
 * 🎓 CONCEPT 3: useNavigate Hook
 *    • Programmatic navigation (navigate via code, not clicks)
 *    • Can pass URL parameters (like user ID)
 *    • Better than older <Redirect> component
 *
 * 🎓 CONCEPT 4: Array.map() in JSX
 *    • Transforms array into JSX elements
 *    • Each element MUST have unique 'key' prop
 *    • React uses keys to efficiently update UI
 *
 * 🎓 CONCEPT 5: Conditional Rendering
 *    • Show/hide elements based on conditions
 *    • Uses && operator: condition && <Element />
 *    • Only renders when condition is true
 *
 * 🎓 CONCEPT 6: Async/Await with Redux
 *    • dispatch(start) → dispatch(api call) → dispatch(success/failure)
 *    • This pattern gives us loading states and error handling
 *    • Makes UI responsive to backend operations
 *
 * 🎓 CONCEPT 7: CSS Grid Layout
 *    • Modern layout system (better than float or flexbox for grids)
 *    • repeat(auto-fill, minmax(300px, 1fr)) = responsive magic!
 *    • Automatically creates columns based on screen size
 *
 * 🎓 CONCEPT 8: Component Communication
 *    • Parent (Dashboard) passes functions to child (UserCard)
 *    • Child calls these functions when user clicks buttons
 *    • This is called "lifting state up" pattern
 *
 * 💡 PRO TIP: Notice how this component has NO local state (no useState)?
 *    That's because ALL data comes from Redux! This makes the component
 *    "stateless" and easier to test and debug.
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
