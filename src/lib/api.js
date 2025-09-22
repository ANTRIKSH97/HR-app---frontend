const API_BASE_URL = "https://connecteo.in/hr-app/api";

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

// --- API Tools ---

export const getAllRequests = () => {
  return fetchFromAPI('requests');
};

export const getBirthdaysAndAnniversaries = () => {
  return fetchFromAPI('hr/analytics/birthdays-anniversaries');
};

export const getAcademicAnalytic = () => {
  return fetchFromAPI('hr/academy/analytics');
};

export const getAnalyticsDashboard = () => {
  return fetchFromAPI('hr/analytics/dashboard');
};

export const getComplianceDue = () => {
  return fetchFromAPI('hr/analytics/compliance-due');
};

export const getVacationStatus = () => {
  return fetchFromAPI('hr/vacation/organization-status');
};

export const getVacationCalender = () => {
  return fetchFromAPI('hr/vacation/calendar');
};

export const getVacationReport = () => {
  return fetchFromAPI('hr/vacation/reports');
};

export const postApproveVacation = (applicationId) => {a
  return fetchFromAPI(`hr/vacation/${applicationId}/approve`, {
    method: 'POST',
  });
};

export const getEmployeeDirectory = () => {
    return fetchFromAPI('hr/employees/directory');
};

export const getSearchEmployee = () => {
    return fetchFromAPI('hr/employees/search?q=john');
};

export const getEmployeeProfile = (employeeId) => {
    return fetchFromAPI(`hr/employees/${employeeId}/profile`);
};

/**
 * @param {string | number} employeeId - Jis employee ka profile update karna hai, uski ID
 * @param {object} updatedData - Naya data jo update karna hai
 */
export const putUpdateEmployeeProfile = (employeeId, updatedData) => {
    return fetchFromAPI(`hr/employees/${employeeId}/profile`, {
        method: 'PUT',
        body: JSON.stringify(updatedData),
    });
};

export const getApprovalCenter = () => {
    return fetchFromAPI('hr/approvals/center');
};

export const postApproveRequest = (requestId) => {
    return fetchFromAPI(`hr/approvals/${requestId}/approve`, {
        method: 'POST',
    });
};

export const postRejectRequest = (rejectId) => {
    return fetchFromAPI(`hr/approvals/${request_id}/reject`,{
        method: 'POST',
    }); 
};