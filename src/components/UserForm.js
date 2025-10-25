/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📝 USER FORM COMPONENT - Unified Create & Edit Form
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Single component that handles BOTH create and edit operations
 *
 * 💡 WHY ONE COMPONENT?: DRY Principle! Instead of duplicating code in
 *    separate CreateUser and EditUser components, we intelligently detect
 *    which mode we're in based on the URL.
 *
 * 🔀 MODE DETECTION:
 *    • /create-user → CREATE MODE (empty form)
 *    • /edit-user/123 → EDIT MODE (pre-filled form with user #123's data)
 *
 * ✨ FEATURES:
 *    • 8 form fields (name, email, contact, address)
 *    • Real-time validation
 *    • Loading states during API calls
 *    • Success/error message display
 *    • Dynamic titles & buttons based on mode
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  createUserStart,
  createUserSuccess,
  createUserFailure,
  updateUserStart,
  updateUserSuccess,
  updateUserFailure
} from '../redux/userSlice';
import { createUserApi, updateUserApi } from '../services/fakeApi';

function UserForm() {
  // ═══════════════════════════════════════════════════════════════════════════
  // 🎛️  STEP 1: MODE DETECTION - Are we creating or editing?
  // ═══════════════════════════════════════════════════════════════════════════

  // 🔍 Get userId from URL parameters
  // If URL is /create-user → userId is undefined
  // If URL is /edit-user/123 → userId is "123"
  const { userId } = useParams();

  // 🎯 Determine mode based on whether userId exists
  const isEditMode = userId !== undefined;  // true = editing, false = creating

  // ═══════════════════════════════════════════════════════════════════════════
  // 🔌 STEP 2: HOOKS SETUP - Connect to Redux & Router
  // ═══════════════════════════════════════════════════════════════════════════

  // 📤 Dispatch: Send actions to Redux store
  const dispatch = useDispatch();

  // 🧭 Navigate: Move between pages programmatically
  const navigate = useNavigate();

  // 📊 Get users from Redux store (needed to find user to edit)
  const users = useSelector((state) => state.users.users);
  const { loading, error } = useSelector((state) => state.users);

  // 🔍 Find the specific user we're editing (null if creating new user)
  const userToEdit = isEditMode ? users.find((u) => u.id === parseInt(userId)) : null;

  // ═══════════════════════════════════════════════════════════════════════════
  // 📋 STEP 3: FORM STATE - Manage all form field values
  // ═══════════════════════════════════════════════════════════════════════════

  // 💾 useState: Stores all 8 form field values
  const [formData, setFormData] = useState({
    first_name: '',    // 👤 User's first name
    last_name: '',     // 👤 User's last name
    email: '',         // 📧 Email address
    contact_no: '',    // 📞 Phone number
    city: '',          // 🏙️  City
    state: '',         // 🗺️  State/Province
    pincode: '',       // 📮 ZIP/Postal code
    country: ''        // 🌍 Country
  });

  // ✅ Success message state (shown after successful save)
  const [successMessage, setSuccessMessage] = useState('');

  // ═══════════════════════════════════════════════════════════════════════════
  // ⚡ STEP 4: EFFECT - Load existing user data in edit mode
  // ═══════════════════════════════════════════════════════════════════════════

  // 🔄 useEffect: Runs when component mounts or when isEditMode/userToEdit changes
  useEffect(() => {
    if (isEditMode) {
      if (userToEdit) {
        // ✅ User found! Pre-fill form with their data
        setFormData({
          first_name: userToEdit.first_name,
          last_name: userToEdit.last_name,
          email: userToEdit.email,
          contact_no: userToEdit.contact_no,
          city: userToEdit.city,
          state: userToEdit.state,
          pincode: userToEdit.pincode,
          country: userToEdit.country
        });
      } else {
        // ❌ User not found! Maybe wrong ID in URL?
        alert('User not found!');
        navigate('/dashboard');  // 🏃 Go back to safety
      }
    }
    // 📝 Dependencies: Re-run if these values change
  }, [isEditMode, userToEdit, navigate]);

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎨 STEP 5: EVENT HANDLERS - What happens when user interacts
  // ═══════════════════════════════════════════════════════════════════════════

  /**
   * ⌨️  Handle input changes - Called every time user types in any field
   *
   * 💡 HOW IT WORKS:
   *    - Extracts field name & value from input element
   *    - Updates only that specific field in formData
   *    - Uses spread operator (...) to keep other fields unchanged
   */
  const handleChange = (e) => {
    const { name, value } = e.target;  // 🎯 Get which field & what value
    setFormData({
      ...formData,      // 📋 Keep all other fields the same
      [name]: value     // ✏️  Update only this field
    });
  };

  /**
   * 🚀 Handle form submission - Called when user clicks Save/Create button
   *
   * 🔀 FLOW:
   *    1. Prevent default form submission (no page reload)
   *    2. Check mode: Edit or Create?
   *    3. Dispatch loading action
   *    4. Call appropriate API
   *    5. On success: Update Redux, show message, navigate back
   *    6. On failure: Show error message
   */
  const handleSubmit = async (e) => {
    e.preventDefault();  // 🛑 Stop browser from reloading page

    if (isEditMode) {
      // ═══════════════════════════════════════════════════════════════════════
      // ✏️  EDIT MODE: Update existing user
      // ═══════════════════════════════════════════════════════════════════════

      dispatch(updateUserStart());  // 📢 Tell Redux: "Starting update!"

      try {
        // 🌐 Call fake API to update user
        const response = await updateUserApi(parseInt(userId), formData);

        // ✅ SUCCESS! Update Redux store with new data
        dispatch(updateUserSuccess(response.user));

        // 💬 Show success message to user
        setSuccessMessage('User updated successfully!');

        // ⏰ Wait 1.5 seconds, then navigate back to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);

      } catch (err) {
        // ❌ FAILURE! Show error to user
        dispatch(updateUserFailure(err.message));
      }

    } else {
      // ═══════════════════════════════════════════════════════════════════════
      // ➕ CREATE MODE: Add new user
      // ═══════════════════════════════════════════════════════════════════════

      dispatch(createUserStart());  // 📢 Tell Redux: "Starting create!"

      try {
        // 🌐 Call fake API to create user
        const response = await createUserApi(formData);

        // ✅ SUCCESS! Add new user to Redux store
        dispatch(createUserSuccess(response.user));

        // 💬 Show success message to user
        setSuccessMessage('User created successfully!');

        // ⏰ Wait 1.5 seconds, then navigate back to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);

      } catch (err) {
        // ❌ FAILURE! Show error to user
        dispatch(createUserFailure(err.message));
      }
    }
  };

  /**
   * ❌ Handle cancel button - Go back without saving
   */
  const handleCancel = () => {
    navigate('/dashboard');  // 🏃 Return to dashboard
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎨 STEP 6: DYNAMIC VALUES - Changes based on Create vs Edit mode
  // ═══════════════════════════════════════════════════════════════════════════

  const pageTitle = isEditMode ? 'Edit User' : 'Create New User';
  const pageSubtitle = isEditMode
    ? 'Update user information'
    : 'Fill in the details to add a new user';
  const buttonText = isEditMode ? 'Update User' : 'Create User';
  const loadingText = isEditMode ? 'Updating...' : 'Creating...';
  const titleColor = isEditMode ? '#ff9800' : '#1976d2';      // 🟠 Orange vs 🔵 Blue
  const buttonColor = isEditMode ? '#ff9800' : '#4caf50';     // 🟠 Orange vs 🟢 Green

  // ═══════════════════════════════════════════════════════════════════════════
  // 🎬 STEP 7: RENDER - What the user sees
  // ═══════════════════════════════════════════════════════════════════════════

  return (
    <div style={styles.container}>
      <div style={styles.formBox}>

        {/* ═══════════════════════ HEADER SECTION ═══════════════════════ */}
        <div style={styles.header}>
          <h1 style={{ ...styles.title, color: titleColor }}>{pageTitle}</h1>
          <p style={styles.subtitle}>{pageSubtitle}</p>
        </div>

        {/* ═══════════════════════ SUCCESS MESSAGE ═══════════════════════ */}
        {successMessage && <div style={styles.success}>{successMessage}</div>}

        {/* ═══════════════════════ ERROR MESSAGE ═══════════════════════ */}
        {error && <div style={styles.error}>{error}</div>}

        {/* ═══════════════════════ FORM ═══════════════════════ */}
        <form onSubmit={handleSubmit} style={styles.form}>

          {/* 👤 Row 1: First Name and Last Name */}
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>First Name *</label>
              <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} placeholder="Enter first name" style={styles.input} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Last Name *</label>
              <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} placeholder="Enter last name" style={styles.input} required />
            </div>
          </div>

          {/* 📧 Row 2: Email and Contact */}
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email *</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter email" style={styles.input} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Contact Number *</label>
              <input type="tel" name="contact_no" value={formData.contact_no} onChange={handleChange} placeholder="Enter contact number" style={styles.input} required />
            </div>
          </div>

          {/* 🏙️  Row 3: City and State */}
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>City *</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Enter city" style={styles.input} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>State *</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange} placeholder="Enter state" style={styles.input} required />
            </div>
          </div>

          {/* 📮 Row 4: Pincode and Country */}
          <div style={styles.row}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Pincode *</label>
              <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Enter pincode" style={styles.input} required />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Country *</label>
              <input type="text" name="country" value={formData.country} onChange={handleChange} placeholder="Enter country" style={styles.input} required />
            </div>
          </div>

          {/* 🔘 Action Buttons */}
          <div style={styles.buttonGroup}>
            <button type="button" onClick={handleCancel} style={styles.cancelButton} disabled={loading}> Cancel </button>
            <button type="submit" style={{ ...styles.submitButton, backgroundColor: buttonColor }} disabled={loading}> {loading ? loadingText : buttonText} </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 INLINE STYLES - Component styling definitions
// ═══════════════════════════════════════════════════════════════════════════
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formBox: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '800px',
  },
  header: {
    marginBottom: '30px',
  },
  title: {
    margin: '0 0 10px 0',
    fontSize: '28px',
  },
  subtitle: {
    margin: 0,
    color: '#666',
    fontSize: '14px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',    // 📐 Two equal columns
    gap: '20px',
    marginBottom: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    color: '#333',
    fontSize: '14px',
    fontWeight: '500',
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '14px',
    transition: 'border-color 0.3s',  // ✨ Smooth transition on focus
  },
  buttonGroup: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'flex-end',       // 👉 Buttons aligned to right
    marginTop: '10px',
  },
  cancelButton: {
    padding: '12px 30px',
    backgroundColor: '#666',          // ⚫ Gray
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  submitButton: {
    padding: '12px 30px',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    // 🎨 backgroundColor is set dynamically based on mode!
  },
  success: {
    backgroundColor: '#e8f5e9',       // 🟢 Light green
    color: '#2e7d32',                 // 🟢 Dark green text
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    fontSize: '14px',
    textAlign: 'center',
  },
  error: {
    backgroundColor: '#ffebee',       // 🔴 Light red
    color: '#c62828',                 // 🔴 Dark red text
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    fontSize: '14px',
  },
};

export default UserForm;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🎓 LEARNING NOTES
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 📚 KEY CONCEPTS DEMONSTRATED:
 *
 * 1️⃣  CONDITIONAL LOGIC: Using `isEditMode` to change behavior
 *    • Same component, different functionality based on URL
 *
 * 2️⃣  REACT HOOKS:
 *    • useState: Manage form data & messages
 *    • useEffect: Load user data when component mounts
 *    • useParams: Get data from URL
 *    • useSelector: Read from Redux store
 *    • useDispatch: Send actions to Redux store
 *    • useNavigate: Move between pages
 *
 * 3️⃣  CONTROLLED INPUTS: Form values are controlled by React state
 *    • Every keystroke updates state via onChange
 *    • Value is always synced with formData
 *
 * 4️⃣  ASYNC/AWAIT: Handle API calls cleanly
 *    • Wait for API response before continuing
 *    • Use try/catch for error handling
 *
 * 5️⃣  DYNAMIC STYLING: Change colors/text based on mode
 *    • Orange for edit, Blue/Green for create
 *
 * 💡 PRO TIP: This "smart component" pattern (one component, multiple modes)
 *    is industry standard! You'll see it everywhere in production apps.
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
