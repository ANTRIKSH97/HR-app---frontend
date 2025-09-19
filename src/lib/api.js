// const API_BASE_URL = "https://your-backend-api-url.com/api"; // Yeh sirf example hai

// /**
//  * Yeh humara master tool hai jo backend se baat karega.
//  * @param {string} endpoint - URL ka aakhri hissa (jaise 'requests', 'employees/8')
//  * @param {object} options - Fetch API ke options (jaise method, body)
//  * @returns {Promise<any>} - Backend se mila hua data
//  */
// async function fetchFromAPI(endpoint, options = {}) {
//   try {
//     const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
//       // Har request ke saath yeh headers jayenge
//       headers: {
//         'Content-Type': 'application/json',
//         // 'Authorization': `Bearer ${token}` // Jab login system banega, to token yahan aayega
//       },
//       ...options, // Baaki ke options yahan aa jayenge (method, body, etc.)
//     });

//     // Agar server ne error diya (jaise 404, 500), to use handle karo
//     if (!response.ok) {
//       const errorData = await response.json();
//       throw new Error(errorData.message || `API Error: ${response.status}`);
//     }

//     // Agar sab theek hai, to JSON data return karo
//     return await response.json();
//   } catch (error) {
//     console.error(`API call [${endpoint}] fail ho gayi:`, error);
//     // Error ko aage component tak bhej do taaki wahan message dikha sakein
//     throw error;
//   }
// }

// // --- Ab hum is master tool se chote-chote, aasan tools banayenge ---

// // Tool #1: Saari requests laane ke liye (GET)
// export const getAllRequests = () => {
//   return fetchFromAPI('requests'); // GET request to /api/requests
// };

// // Tool #2: Ek user ki saari requests laane ke liye (GET)
// export const getRequestsByUserId = (userId) => {
//   return fetchFromAPI(`requests?userId=${userId}`); // GET request to /api/requests?userId=8
// };

// // Tool #3: Ek nayi leave request bhejne ke liye (POST)
// export const submitLeaveRequest = (leaveData) => {
//   return fetchFromAPI('requests/leave', {
//     method: 'POST',
//     body: JSON.stringify(leaveData),
//   });
// };

// // Tool #4: Ek request ko approve karne ke liye (POST)
// export const approveRequestById = (requestId) => {
//   return fetchFromAPI(`requests/${requestId}/approve`, {
//     method: 'POST',
//   });
// };

