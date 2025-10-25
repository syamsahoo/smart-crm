/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🃏 USER CARD COMPONENT - Individual User Display Card
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Displays a single user's information in a beautiful card format
 *    with edit and delete action buttons.
 *
 * 💡 WHY THIS COMPONENT?: Reusable card design! Instead of repeating UI code
 *    for each user in Dashboard, we create one component and reuse it.
 *
 * ⚙️ HOW IT WORKS:
 *    1. Receives user data as props from parent (Dashboard)
 *    2. Displays user information in organized sections
 *    3. Provides Edit and Delete buttons
 *    4. Calls parent's callback functions when buttons are clicked
 *
 * 🎨 DESIGN PATTERN: Presentational Component
 *    • Only displays data, doesn't manage state
 *    • Receives everything via props
 *    • Calls parent functions for actions
 *
 * 🔗 CONNECTED TO:
 *    • Dashboard (parent component)
 * ═══════════════════════════════════════════════════════════════════════════
 */

import React from 'react';

/*
 * ───────────────────────────────────────────────────────────────────────────
 * 🎯 COMPONENT PROPS - What this component receives
 * ───────────────────────────────────────────────────────────────────────────
 *
 * @param {Object} user - User object with all user data
 *   • first_name, last_name - User's name
 *   • email - User's email address
 *   • contact_no - Phone number
 *   • city, state, pincode, country - Location details
 *
 * @param {Function} onEdit - Callback function when Edit button is clicked
 *   • Parent (Dashboard) provides this function
 *   • Receives entire user object as parameter
 *
 * @param {Function} onDelete - Callback function when Delete button is clicked
 *   • Parent (Dashboard) provides this function
 *   • Receives user.id as parameter
 * ───────────────────────────────────────────────────────────────────────────
 */
function UserCard({ user, onEdit, onDelete }) {
  return (
    <div style={styles.card}>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 📋 HEADER SECTION - User's full name */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div style={styles.header}>
        <h3 style={styles.name}>
          {user.first_name} {user.last_name}  {/* 👤 Full name */}
        </h3>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 📊 BODY SECTION - User details */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div style={styles.body}>

        {/* 📧 EMAIL FIELD */}
        <div style={styles.field}>
          <span style={styles.label}>Email:</span>
          <span style={styles.value}>{user.email}</span>
        </div>

        {/* 📞 CONTACT NUMBER FIELD */}
        <div style={styles.field}>
          <span style={styles.label}>Contact:</span>
          <span style={styles.value}>{user.contact_no}</span>
        </div>

        {/* 🏙️ LOCATION FIELD - City, State, Pincode */}
        <div style={styles.field}>
          <span style={styles.label}>Location:</span>
          <span style={styles.value}>
            {user.city}, {user.state} - {user.pincode}
          </span>
        </div>

        {/* 🌍 COUNTRY FIELD */}
        <div style={styles.field}>
          <span style={styles.label}>Country:</span>
          <span style={styles.value}>{user.country}</span>
        </div>

        {/* ─────────────────────────────────────────────────────────────────── */}
        {/* 🎬 ACTION BUTTONS - Edit and Delete */}
        {/* ─────────────────────────────────────────────────────────────────── */}
        <div style={styles.buttonGroup}>
          {/* ✏️ EDIT BUTTON - Passes entire user object to parent */}
          <button
            onClick={() => onEdit(user)}
            style={styles.editButton}
          >
            Edit
          </button>

          {/* 🗑️ DELETE BUTTON - Passes only user ID to parent */}
          <button
            onClick={() => onDelete(user.id)}
            style={styles.deleteButton}
          >
            Delete
          </button>
        </div>

      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 INLINE STYLES - Component styling (CSS-in-JS approach)
// ═══════════════════════════════════════════════════════════════════════════
const styles = {
  // 🃏 Card container
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',  // ⭕ Rounded corners
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',  // ✨ Subtle shadow
    overflow: 'hidden',  // ⚠️ Prevents child elements from overflowing rounded corners
    transition: 'transform 0.2s, box-shadow 0.2s',  // ✨ Smooth hover effect

    // 💡 TIP: Add hover effect in your App.css like:
    // .card:hover { transform: translateY(-4px); box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
  },

  // 📋 Header section (blue background with name)
  header: {
    backgroundColor: '#1976d2',  // 🔵 Blue background
    padding: '15px 20px',
  },

  // 👤 User's full name
  name: {
    margin: 0,
    color: 'white',
    fontSize: '18px',
    fontWeight: '600',  // ✨ Semi-bold
  },

  // 📊 Body section (contains all user details)
  body: {
    padding: '20px',
  },

  // 📦 Individual field container
  field: {
    marginBottom: '12px',
    display: 'flex',
    flexDirection: 'column',  // ⬇️ Stack label above value
  },

  // 🏷️ Field label (Email:, Contact:, etc.)
  label: {
    fontSize: '12px',
    color: '#666',  // 🌫️ Gray text
    fontWeight: '500',
    marginBottom: '4px',
  },

  // 📝 Field value (actual email, contact, etc.)
  value: {
    fontSize: '14px',
    color: '#333',  // ⬛ Dark gray text
  },

  // 🎬 Button group container
  buttonGroup: {
    display: 'flex',
    gap: '10px',  // ↔️ Space between buttons
    marginTop: '15px',
    paddingTop: '15px',
    borderTop: '1px solid #e0e0e0',  // ─── Separator line above buttons
  },

  // ✏️ Edit button
  editButton: {
    flex: 1,  // 📏 Equal width with delete button
    padding: '8px 16px',
    backgroundColor: '#ff9800',  // 🟠 Orange background
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',  // 👆 Show pointer on hover
    transition: 'background-color 0.3s',  // ✨ Smooth color change on hover
  },

  // 🗑️ Delete button
  deleteButton: {
    flex: 1,  // 📏 Equal width with edit button
    padding: '8px 16px',
    backgroundColor: '#f44336',  // 🔴 Red background
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',  // 👆 Show pointer on hover
    transition: 'background-color 0.3s',  // ✨ Smooth color change on hover
  },
};

export default UserCard;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This Component
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: Props Destructuring
 *    • function UserCard({ user, onEdit, onDelete }) = destructuring
 *    • Instead of: function UserCard(props) { const user = props.user; ... }
 *    • Cleaner, more readable code
 *    • We immediately see what props the component needs
 *
 * 🎓 CONCEPT 2: Presentational vs Container Components
 *    • PRESENTATIONAL (this component): Just displays data, no logic
 *    • CONTAINER (Dashboard): Handles logic, fetches data, manages state
 *    • This separation makes code easier to maintain and test
 *
 * 🎓 CONCEPT 3: Callback Props
 *    • onEdit and onDelete are FUNCTIONS passed from parent
 *    • Child calls them via onClick={() => onEdit(user)}
 *    • This is "lifting state up" - child notifies parent of events
 *    • Parent decides what happens, child just triggers the event
 *
 * 🎓 CONCEPT 4: Arrow Functions in onClick
 *    • onClick={() => onEdit(user)} creates a NEW function
 *    • This new function calls onEdit(user) when button is clicked
 *    • WHY?: We need to pass the user object as an argument
 *    • Without arrow function: onClick={onEdit} would call with event object
 *
 * 🎓 CONCEPT 5: Template Literals in JSX
 *    • {user.city}, {user.state} - {user.pincode} = string interpolation
 *    • Combines multiple values into one display string
 *    • React automatically converts to string for display
 *
 * 🎓 CONCEPT 6: flex: 1 CSS Property
 *    • Makes both buttons equal width
 *    • Each button takes 1 fraction of available space
 *    • If container is 300px, each button gets 150px (minus gap)
 *
 * 🎓 CONCEPT 7: Reusability
 *    • This component is used multiple times in Dashboard
 *    • Each instance gets different user data via props
 *    • ONE component definition = MANY instances
 *    • This is the power of component-based architecture!
 *
 * 🎓 CONCEPT 8: Separation of Concerns
 *    • UserCard DISPLAYS user → doesn't know where data came from
 *    • Dashboard PROVIDES user → doesn't know how it's displayed
 *    • You could change the card design without touching Dashboard
 *    • You could change data source without touching UserCard
 *
 * 💡 PRO TIP: This is a "dumb component" (also called presentational).
 *    It has no state, no side effects, no business logic. It just receives
 *    props and displays them. These are the EASIEST to test and maintain!
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
