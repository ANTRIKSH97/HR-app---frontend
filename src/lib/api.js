const API_BASE_URL = "http://localhost:3001/api";

async function fetchFromAPI(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API call to [${endpoint}] fail ho gayi:`, error);
    throw error;
  }
}

// api.js

// Get all courses
export const getAllCourses = () => {
  return fetchFromAPI("courses");
};

// Create a new course
export const createCourse = (courseData) => {
  return fetchFromAPI("courses", {
    method: "POST",
    body: JSON.stringify(courseData),
  });
};
// Offboarding APIs
// ========================

export const getAllOffboardingProcesses = () => {
  return fetchFromAPI("offboarding");
};

export const getOffboardingProcessById = (userBitrixId) => {
  return fetchFromAPI(`offboarding/${userBitrixId}`);
};

export const createOffboardingProcess = (processData) => {
  return fetchFromAPI("offboarding/add-offboard", {
    method: "POST",
    body: JSON.stringify(processData),
  });
};

// ========================
// User APIs
// ========================

export const getAllUsers = () => {
  return fetchFromAPI("users");
};


// in your lib/api.js file

// ... other functions

// ========================
// Attendance APIs
// ========================
// in lib/api.js

// ... other functions

// ========================
// Attendance APIs (Updated for Bitrix)
// ========================

/**
 * Gets the last attendance status for the current user from Bitrix.
 */
export const getCurrentUserStatus = () => {
  // This endpoint might also need the user_bitrix_id, depending on your backend
  // For now, assuming it gets it from the server session
  return fetchFromAPI("attendance/status");
};

/**
 * Performs a check-in via the Bitrix API.
 */
export const checkIn = (userId) => {
  return fetchFromAPI("attendance/checkin", { // CORRECTED: URL is 'checkin'
    method: "POST",
    body: JSON.stringify({ user_bitrix_id: userId }), // ADDED: Send user ID in body
  });
};

/**
 * Performs a check-out via the Bitrix API.
 */
export const checkOut = (userId) => {
  return fetchFromAPI("attendance/checkout", { // CORRECTED: URL is 'checkout'
    method: "POST",
    body: JSON.stringify({ user_bitrix_id: userId }), // ADDED: Send user ID in body
  });
};

/**
 * Gets all attendance logs for today for HR/Admin.
 * This function remains the same as it uses your other route.
 */
export const getTodaysAttendanceLogs = () => {
  return fetchFromAPI("hr/attendance/today-logs");
};