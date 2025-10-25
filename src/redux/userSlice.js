/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 👥 USER SLICE - User Data State Management
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Manages the list of users and all CRUD operations
 *    (Create, Read, Update, Delete)
 *
 * 💡 WHY REDUX?: Users list needs to be shared between Dashboard, UserForm,
 *    and potentially other components. Redux gives us one central list that
 *    automatically updates everywhere when modified!
 *
 * ⚙️ HOW IT WORKS:
 *    1. Initial state contains sample users for demonstration
 *    2. Components dispatch actions to create/update/delete users
 *    3. Reducers modify the users array in response
 *    4. All components reading users array automatically re-render
 *
 * 🎓 CRUD OPERATIONS:
 *    • CREATE → adds new user to beginning of array
 *    • READ → components read users array via useSelector
 *    • UPDATE → finds user by ID and replaces with updated version
 *    • DELETE → filters out user with matching ID
 *
 * 🔗 CONNECTED TO:
 *    • Dashboard (reads users, dispatches delete)
 *    • UserForm (dispatches create/update)
 *    • UserCard (displays individual users)
 * ═══════════════════════════════════════════════════════════════════════════
 */

import { createSlice } from '@reduxjs/toolkit';

// ═══════════════════════════════════════════════════════════════════════════
// 🎬 INITIAL STATE - Sample users for demonstration
// ═══════════════════════════════════════════════════════════════════════════
const initialState = {
  users: [
    // 👤 Sample User 1 - John Doe
    {
      id: 1,
      first_name: 'John',
      last_name: 'Doe',
      email: 'john.doe@example.com',
      contact_no: '+1234567890',
      city: 'New York',
      state: 'NY',
      pincode: '10001',
      country: 'USA'
    },
    // 👤 Sample User 2 - Jane Smith
    {
      id: 2,
      first_name: 'Jane',
      last_name: 'Smith',
      email: 'jane.smith@example.com',
      contact_no: '+1987654321',
      city: 'Los Angeles',
      state: 'CA',
      pincode: '90001',
      country: 'USA'
    },
    // 👤 Sample User 3 - Raj Patel
    {
      id: 3,
      first_name: 'Raj',
      last_name: 'Patel',
      email: 'raj.patel@example.com',
      contact_no: '+919876543210',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India'
    }
  ],
  loading: false,  // ⏳ Is API call in progress?
  error: null      // ❌ Error message if operation fails
};

// 💡 TIP: These sample users appear immediately when you first login!
//    In production, you'd fetch users from a real backend API.

// ═══════════════════════════════════════════════════════════════════════════
// 🏭 CREATE USER SLICE - Defines state, actions, and reducers
// ═══════════════════════════════════════════════════════════════════════════
const userSlice = createSlice({
  name: 'users',  // 🏷️ Name of this slice
  initialState,   // 🎬 Starting state
  reducers: {     // 🎯 Actions that can modify this state

    /*
     * ─────────────────────────────────────────────────────────────────────
     * 🟡 CREATE USER START - User submitted create form, API call started
     * ─────────────────────────────────────────────────────────────────────
     */
    createUserStart: (state) => {
      state.loading = true;   // ⏳ Show loading state
      state.error = null;     // 🧹 Clear previous errors
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * ✅ CREATE USER SUCCESS - API confirmed user created, add to list
     * ─────────────────────────────────────────────────────────────────────
     */
    createUserSuccess: (state, action) => {
      state.loading = false;              // ⏳ Stop loading
      state.users.unshift(action.payload); // ➕ Add new user to BEGINNING of array
      state.error = null;                 // 🧹 Clear errors

      // 💡 WHY unshift()?: Adds to beginning so new user appears at top of list
      //    Alternative: state.users.push(action.payload) adds to end
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * ❌ CREATE USER FAILURE - API rejected, show error
     * ─────────────────────────────────────────────────────────────────────
     */
    createUserFailure: (state, action) => {
      state.loading = false;        // ⏳ Stop loading
      state.error = action.payload; // ❌ Store error message
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * 🟡 UPDATE USER START - User submitted edit form, API call started
     * ─────────────────────────────────────────────────────────────────────
     */
    updateUserStart: (state) => {
      state.loading = true;   // ⏳ Show loading state
      state.error = null;     // 🧹 Clear previous errors
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * ✅ UPDATE USER SUCCESS - API confirmed update, replace user in list
     * ─────────────────────────────────────────────────────────────────────
     */
    updateUserSuccess: (state, action) => {
      state.loading = false;  // ⏳ Stop loading

      // 🔍 Find the user in array by ID
      const index = state.users.findIndex(user => user.id === action.payload.id);

      if (index !== -1) {
        // ✅ Found user → Replace with updated version
        state.users[index] = action.payload;

        // 💡 TIP: action.payload contains the complete updated user object
      }

      state.error = null;  // 🧹 Clear errors
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * ❌ UPDATE USER FAILURE - API rejected update, show error
     * ─────────────────────────────────────────────────────────────────────
     */
    updateUserFailure: (state, action) => {
      state.loading = false;        // ⏳ Stop loading
      state.error = action.payload; // ❌ Store error message
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * 🟡 DELETE USER START - User clicked delete, API call started
     * ─────────────────────────────────────────────────────────────────────
     */
    deleteUserStart: (state) => {
      state.loading = true;   // ⏳ Show loading state
      state.error = null;     // 🧹 Clear previous errors
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * ✅ DELETE USER SUCCESS - API confirmed deletion, remove from list
     * ─────────────────────────────────────────────────────────────────────
     */
    deleteUserSuccess: (state, action) => {
      state.loading = false;  // ⏳ Stop loading

      // 🗑️ Filter out the deleted user (keep all users EXCEPT this ID)
      state.users = state.users.filter(user => user.id !== action.payload);

      state.error = null;  // 🧹 Clear errors

      // 💡 TIP: action.payload contains just the user ID (not whole user object)
      //    filter() creates new array without the deleted user
    },

    /*
     * ─────────────────────────────────────────────────────────────────────
     * ❌ DELETE USER FAILURE - API rejected deletion, show error
     * ─────────────────────────────────────────────────────────────────────
     */
    deleteUserFailure: (state, action) => {
      state.loading = false;        // ⏳ Stop loading
      state.error = action.payload; // ❌ Store error message
    }
  }
});

// ═══════════════════════════════════════════════════════════════════════════
// 📤 EXPORT ACTIONS - Make all 9 actions available to components
// ═══════════════════════════════════════════════════════════════════════════
export const {
  createUserStart,
  createUserSuccess,
  createUserFailure,
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  deleteUserFailure
} = userSlice.actions;

// 💡 TIP: Each CRUD operation has 3 actions (start, success, failure)
//    This gives us loading states and error handling for each operation

// ═══════════════════════════════════════════════════════════════════════════
// 📤 EXPORT REDUCER - Make reducer available to store
// ═══════════════════════════════════════════════════════════════════════════
export default userSlice.reducer;

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 LEARNING NOTES - Key Concepts in This File
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎓 CONCEPT 1: Array Methods for State Updates
 *    • unshift(item) → Adds to BEGINNING of array
 *    • push(item) → Adds to END of array
 *    • filter(condition) → Creates NEW array with only matching items
 *    • findIndex(condition) → Finds position of item in array
 *    • These are the building blocks of CRUD operations!
 *
 * 🎓 CONCEPT 2: Immutability (Behind the Scenes)
 *    • Redux requires immutability - never modify state directly
 *    • state.users.push() looks like mutation, but Immer handles it
 *    • Immer converts to: state.users = [...state.users, newUser]
 *    • You write simple code, Immer ensures immutability ✨
 *
 * 🎓 CONCEPT 3: Why Three Actions Per Operation?
 *    • START: Sets loading=true (shows spinner to user)
 *    • SUCCESS: Sets loading=false, updates data (operation worked!)
 *    • FAILURE: Sets loading=false, stores error (operation failed!)
 *    • This pattern makes UI responsive and user-friendly
 *
 * 🎓 CONCEPT 4: Finding and Updating in Arrays
 *    • findIndex() returns position of item (or -1 if not found)
 *    • Check index !== -1 before updating (safety!)
 *    • state.users[index] = newUser replaces entire object
 *    • This is how you UPDATE an item in an array
 *
 * 🎓 CONCEPT 5: Filtering Arrays
 *    • filter(user => user.id !== deletedId) keeps all EXCEPT deleted
 *    • Returns NEW array without the deleted item
 *    • Original array unchanged (immutability!)
 *    • This is how you DELETE an item from an array
 *
 * 🎓 CONCEPT 6: Sample Data vs Real Data
 *    • initialState has sample users for learning/testing
 *    • In production, you'd start with empty array: users: []
 *    • Then fetch real users from API on dashboard load
 *    • Sample data is great for development without backend!
 *
 * 🎓 CONCEPT 7: Normalized State (Advanced Topic)
 *    • Current approach: users stored as array
 *    • Advanced approach: users stored as object with IDs as keys
 *    • Normalized state makes lookups faster: users[id] vs users.find()
 *    • Redux Toolkit has createEntityAdapter for this!
 *
 * 💡 PRO TIP: Notice how we separate "what happened" (action) from
 *    "how to update state" (reducer). This separation makes code
 *    testable, predictable, and easier to debug! 🎯
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
