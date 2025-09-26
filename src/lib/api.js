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
// HR app-apis
// Birthdays and anniversaries endpoints.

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

// vacations endpoints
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

//employee management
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

// approval endpoints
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

// leave endpoints
export const getLeaveStatus = () => {
  return fetchFromAPI('hr/leave/organization-status');
};

export const getAllleaveapplication = () => {
  return fetchFromAPI('hr/leave/all-applications');
};

export const getAttendanceOverview = () => {
  return fetchFromAPI('hr/attendance/overview');
};

// employee lifecycle 

export const getOnboardingCenter = () => {
  return fetchFromAPI('hr/onboarding/center');
};

export const getOffboardingCenter = () => {
  return fetchFromAPI('hr/offboarding/center');
};

export const putUpdateOnboardingTask = (employeeId, updatedTasks) => {
    return fetchFromAPI(`hr/onboarding/${employeeId}/tasks`, {
        method: 'PUT',
        body: JSON.stringify(updatedTasks),
    });
};

export const putUpdateOffboardingTask = (employeeId, updatedTasks) => {
    return fetchFromAPI(`hr/offboarding/${employeeId}/tasks`, {
        method: 'PUT',
        body: JSON.stringify(updatedTasks),
    });
};

//Training Admis. 

export const getTrainingsAssignments = () => {
  return fetchFromAPI('hr/academy/assignments');
};

export const getDepartmentprogess = () => {
  return fetchFromAPI('hr/academy/department-progress');
};

export const postEnrollEmployee = (enrollmentData) => {
    return fetchFromAPI(`hr/academy/enroll`, {
        method: 'POST',
        body: JSON.stringify(enrollmentData),
    });
};

// system setting 

export const getSystemsetting = () => {
  return fetchFromAPI('hr/settings');
};

//AgentView Api

