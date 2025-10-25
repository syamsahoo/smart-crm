/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🎭 FAKE API SERVICE - Mock Backend Simulation
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 PURPOSE: Simulate real API calls without needing an actual backend
 *
 * 💡 WHY?: This lets us build and test the frontend before the backend is ready!
 *
 * ⚙️  HOW?: We use setTimeout() to mimic network delays (1-1.5 seconds)
 *           Real APIs take time to respond, so we simulate that here.
 *
 * 📦 CONTAINS: 4 API functions
 *    • loginApi()       - Authenticate users
 *    • createUserApi()  - Add new users to the system
 *    • updateUserApi()  - Modify existing user data
 *    • deleteUserApi()  - Remove users from the system
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 🔐 LOGIN API - User Authentication
// ═══════════════════════════════════════════════════════════════════════════
/**
 * 🎯 GOAL: Check if username and password are correct
 *
 * 📝 CREDENTIALS:
 *    Username: admin
 *    Password: admin
 *
 * ⏱️  DELAY: 1 second (simulates server processing time)
 *
 * ✅ SUCCESS: Returns fake JWT token + user info
 * ❌ FAILURE: Returns error message
 */
export const loginApi = (username, password) => {
  return new Promise((resolve, reject) => {
    // ⏰ Simulate network delay (real APIs aren't instant!)
    setTimeout(() => {

      // 🔍 Check if credentials match our hardcoded values
      if (username === 'admin' && password === 'admin') {
        // ✅ SUCCESS PATH: Credentials are correct!
        resolve({
          success: true,
          token: 'fake-jwt-token-12345',  // 🎫 In real app, this would be encrypted
          user: {
            username: 'admin',
            role: 'administrator'
          }
        });
      } else {
        // ❌ FAILURE PATH: Wrong credentials!
        reject({
          success: false,
          message: 'Invalid username or password'
        });
      }

    }, 1000); // ⏱️ 1 second delay
  });
};

// ═══════════════════════════════════════════════════════════════════════════
// ➕ CREATE USER API - Add New User to Database
// ═══════════════════════════════════════════════════════════════════════════
/**
 * 🎯 GOAL: Add a brand new user to our CRM system
 *
 * 📥 INPUT: userData object with user details (name, email, etc.)
 *
 * ⏱️  DELAY: 1.5 seconds (create operations take slightly longer)
 *
 * ✅ SUCCESS: Returns the created user with a unique ID
 * ❌ FAILURE: Returns error if required fields are missing
 */
export const createUserApi = (userData) => {
  return new Promise((resolve, reject) => {
    // ⏰ Simulate API processing time
    setTimeout(() => {
      // 🔍 VALIDATION: Check if required fields exist
      if (!userData.email || !userData.first_name) {
        // ❌ Missing required data!
        reject({ success: false, message: 'Email and First Name are required' });
        return; // 🛑 Stop here, don't continue
      }

      // ✅ SUCCESS PATH: All required data is present
      resolve({
        success: true,
        message: 'User created successfully',
        user: {
          id: Date.now(),              // 🆔 Generate unique ID using timestamp
          ...userData,                 // 📋 Spread operator: copy all user fields
          created_at: new Date().toISOString()  // 📅 Add creation timestamp
        }
      });

    }, 1500); // ⏱️ 1.5 second delay
  });
};

// ═══════════════════════════════════════════════════════════════════════════
// ✏️ UPDATE USER API - Modify Existing User Data
// ═══════════════════════════════════════════════════════════════════════════
/**
 * 🎯 GOAL: Update an existing user's information
 *
 * 📥 INPUT:
 *    - userId: ID of the user to update
 *    - userData: New user information
 *
 * ⏱️  DELAY: 1.5 seconds
 *
 * ✅ SUCCESS: Returns updated user with new timestamp
 * ❌ FAILURE: Returns error if validation fails
 *
 * 💡 TIP: In a real API, you'd check if the user exists first!
 */
export const updateUserApi = (userId, userData) => {
  return new Promise((resolve, reject) => {
    // ⏰ Simulate network delay
    setTimeout(() => {
      // 🔍 VALIDATION: Ensure required fields are present
      if (!userData.email || !userData.first_name) {
        // ❌ Missing critical data
        reject({ success: false, message: 'Email and First Name are required' });
        return;
      }

      // ✅ SUCCESS PATH: Update successful!
      resolve({
        success: true,
        message: 'User updated successfully',
        user: {
          id: userId,                  // 🔖 Keep the original user ID
          ...userData,                 // 📝 Apply the new data
          updated_at: new Date().toISOString()  // 📅 Track when it was updated
        }
      });

    }, 1500); // ⏱️ 1.5 second delay
  });
};

// ═══════════════════════════════════════════════════════════════════════════
// 🗑️  DELETE USER API - Remove User from Database
// ═══════════════════════════════════════════════════════════════════════════
/**
 * 🎯 GOAL: Permanently delete a user from the system
 *
 * 📥 INPUT: userId - ID of user to delete
 *
 * ⏱️  DELAY: 1 second (delete is faster than create/update)
 *
 * ✅ SUCCESS: Returns confirmation message
 * ❌ FAILURE: Returns error if no userId provided
 *
 * ⚠️  IMPORTANT: In a real app, you'd:
 *    1. Check if user exists
 *    2. Check permissions (can this user delete others?)
 *    3. Maybe do a "soft delete" instead (mark as deleted, don't actually remove)
 */
export const deleteUserApi = (userId) => {
  return new Promise((resolve, reject) => {
    // ⏰ Simulate API delay
    setTimeout(() => {

      // 🔍 VALIDATION: Make sure we have a user ID
      if (!userId) {
        // ❌ No ID provided!
        reject({ success: false, message: 'User ID is required' });
        return;
      }

      // ✅ SUCCESS PATH: User deleted!
      resolve({
        success: true,
        message: 'User deleted successfully',
        userId: userId  // 🎫 Return the ID so frontend knows which user was removed
      });

    }, 1000); // ⏱️ 1 second delay (delete is quick!)
  });
};

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🎓 LEARNING NOTES
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 📚 PROMISES: What are they?
 *    Promises handle async operations (things that take time).
 *    They can either resolve() = success, or reject() = failure
 *
 * 📚 setTimeout(): Why use it?
 *    Real APIs take time to respond (network latency, server processing).
 *    By adding delays, our app feels more realistic during development.
 *
 * 📚 ASYNC/AWAIT: How does this work with Promises?
 *    When you call these functions with 'await', your code waits for the
 *    Promise to finish before continuing. Makes async code look synchronous!
 *
 * 💡 PRO TIP: When you connect to a real backend, just replace these
 *    functions with real fetch() or axios() calls. The rest of your app
 *    won't need to change!
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
