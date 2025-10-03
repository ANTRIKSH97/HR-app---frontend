import React, { useState, useEffect } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import SimpleHeader from "../../components/shared/SimpleHeader";
import { brand } from "../../lib/config";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

// 1. IMPORT YOUR REAL API FUNCTIONS
import { 
    getCurrentUserStatus, 
    getTodaysAttendanceLogs,
    getAllUsers, // Import getAllUsers for the HR dropdown
    checkIn, 
    checkOut 
} from "../../lib/api"; // Make sure this path is correct

function Attendance({ role, currentUser }) {
  // 2. STATE MANAGEMENT FOR REAL API DATA
  const [userStatus, setUserStatus] = useState(null);
  const [todayLogs, setTodayLogs] = useState([]);
  const [allUsers, setAllUsers] = useState([]); // For the HR Manager dropdown
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(currentUser);

  // 3. REUSABLE FUNCTION TO FETCH ALL DATA
  const fetchData = async () => {
    try {
      const [statusData, logsData, usersData] = await Promise.all([
        getCurrentUserStatus(),
        getTodaysAttendanceLogs(),
        getAllUsers() // Fetch all users for the dropdown
      ]);
      
      setUserStatus(statusData);
      setTodayLogs(logsData);
      setAllUsers(usersData);
      
    } catch (err) {
      setError("Failed to load attendance data.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // 4. useEffect TO FETCH DATA ON INITIAL LOAD
  useEffect(() => {
    fetchData();
  }, []); // Runs only once

  // 5. REAL API ACTION HANDLERS
  const handleCheckIn = async () => {
    try {
      await checkIn(); 
      alert("Successfully checked in!");
      fetchData(); // Refresh all data from the server
    } catch (err) {
      alert(`Check-in failed: ${err.message}`);
    }
  };

  const handleCheckOut = async () => {
    try {
      await checkOut(); 
      alert("Successfully checked out!");
      fetchData(); // Refresh all data from the server
    } catch (err) {
      alert(`Check-out failed: ${err.message}`);
    }
  };

  // --- JSX (RETURN STATEMENT) ---
  if (isLoading) {
    return <div>Loading attendance data...</div>;
  }
  if (error) {
    return <div style={{ color: "red" }}>Error: {error}</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardBody>
          <SimpleHeader title="Employee Attendance" />
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            {/* Left Column: User Status */}
            <div>
              {role === "hr_manager" && (
                <div className="mb-4">
                  <h3 className="font-semibold mb-2" style={{ color: brand.primary }}>
                    Select Employee
                  </h3>
                  {/* Dropdown now uses real user data */}
                  <Select
                    value={selectedEmployee.id}
                    onChange={(e) =>
                      setSelectedEmployee(
                        allUsers.find((p) => p.id === parseInt(e.target.value))
                      )
                    }
                  >
                    {allUsers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </Select>
                </div>
              )}
              <div className="p-4 rounded-xl border" style={{ borderColor: brand.border }}>
                <div className="flex items-center gap-3 mb-3">
                  {/* Note: Photo is removed as it's not in the API user data */}
                  <div>
                    <div className="font-medium">{selectedEmployee.name}</div>
                    <div className="text-xs text-gray-500">{selectedEmployee.role}</div>
                  </div>
                </div>
                <div className="text-sm">
                  <p>
                    <strong>Status:</strong>{" "}
                    <Badge tone={userStatus?.status === "Checked-In" ? "success" : "default"}>
                      {userStatus?.status || "Checked-Out"}
                    </Badge>
                  </p>
                  <p className="mt-2">
                    <strong>Last Activity:</strong> {userStatus?.timeStart ? `Checked in at ${new Date(userStatus.timeStart).toLocaleTimeString()}` : "Not checked in today"}
                  </p>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button onClick={handleCheckIn} disabled={userStatus?.status === "Checked-In"}>
                    Check In
                  </Button>
                  <Button v="outline" onClick={handleCheckOut} disabled={userStatus?.status !== "Checked-In"}>
                    Check Out
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column: Location Map (Simplified) */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
                <MapPin size={18} /> Last Recorded Location
              </h3>
              <div className="p-3 rounded-xl border text-center" style={{ borderColor: brand.border }}>
                <img src={`https://placehold.co/400x250/E9F3FF/00205B?text=Location+Map`} alt="Map" className="w-full rounded-lg"/>
                <p className="text-xs text-gray-500 mt-2">
                  Location data from API can be shown here.
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
      
      {/* Lower Section for HR Manager */}
      {role === "hr_manager" && (
        <Card>
          <CardBody>
            <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
              <CalendarCheck size={18} /> Today's Check-ins
            </h3>
            {todayLogs.length > 0 ? (
              <ul className="space-y-2 text-sm max-h-60 overflow-y-auto">
                {/* This list now shows real logs from the API */}
                {todayLogs.map((log) => (
                  <li key={log.id} className="p-2 border-b" style={{ borderColor: brand.border }}>
                    <div className="font-medium">{log.user?.fullName || "Unknown User"}</div>
                    <div className="text-xs text-gray-500">
                      Time: {new Date(log.log_time).toLocaleTimeString()} | Action: {log.log_type}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">No one has checked in yet today.</p>
            )}
          </CardBody>
        </Card>
      )}
    </div>
  );
}

export default Attendance;