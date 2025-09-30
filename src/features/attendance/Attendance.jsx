import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { brand } from "../../lib/config.jsx";
import { people } from "../../lib/data.js";

function Attendance({ role, currentUser }) {
  const [selectedEmployee, setSelectedEmployee] = useState(currentUser);
  const [status, setStatus] = useState("Ready to Check In");
  const [lastCheckIn, setLastCheckIn] = useState(null);
  const [todaysCheckIns, setTodaysCheckIns] = useState([
    {
      employeeId: 30,
      name: "Omar Nasser",
      time: "09:05:12 AM",
      location: "25.1972, 55.2744",
      type: "Field / External",
    },
    {
      employeeId: 23,
      name: "Anne Lacad",
      time: "09:15:30 AM",
      location: "25.2048, 55.2708",
      type: "Office",
    },
  ]);
  const lateShiftEmployees = useMemo(
    () => people.filter((p) => p.lateShift),
    [people]
  );

  useEffect(() => {
    setSelectedEmployee(currentUser);
    setStatus("Ready to Check In");
    setLastCheckIn(null);
  }, [currentUser]);

  // --- YAHAN BADLAV KIYA GAYA HAI ---
  const handleAttendanceAction = (action) => {
    // Geolocation ko abhi ke liye comment kar diya gaya hai
    /*
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(...)
    */

    // Step 1: Nakli (mock) data banayein
    const timestamp = new Date();
    const mockLocationType = "Office (Simulated)";
    
    const attendancePayload = {
      employeeId: selectedEmployee.id,
      employeeName: selectedEmployee.name,
      action: action === 'checkIn' ? "Check-In" : "Check-Out",
      timestamp: timestamp.toISOString(),
      time: timestamp.toLocaleTimeString(),
      location: {
        coordinates: "N/A (Simulated)",
        type: mockLocationType,
      }
    };

    // Step 2: Console mein saaf-suthra message dikhao
    console.log(`--- New Attendance Log (Simulated) ---`);
    console.log(attendancePayload);
    
    // Step 3: UI aur state ko update karo
    if (action === "checkIn") {
      const checkInData = {
        employeeId: selectedEmployee.id,
        name: selectedEmployee.name,
        time: attendancePayload.time,
        location: attendancePayload.location.coordinates,
        type: mockLocationType,
      };
      setTodaysCheckIns((prev) => [
        ...prev.filter((c) => c.employeeId !== selectedEmployee.id),
        checkInData,
      ]);
      setLastCheckIn(`${attendancePayload.time} (${mockLocationType})`);
      setStatus("Checked In");
    } else {
      setStatus("Ready to Check In");
    }
    
    alert(`${attendancePayload.action} successful at ${attendancePayload.time}`);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardBody>
          <SimpleHeader title="Employee Attendance" />
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              {role === "hr_manager" && (
                <div className="mb-4">
                  <h3 className="font-semibold mb-2" style={{ color: brand.primary }}>
                    Select Employee
                  </h3>
                  <Select
                    value={selectedEmployee.id}
                    onChange={(e) =>
                      setSelectedEmployee(
                        people.find((p) => p.id === parseInt(e.target.value))
                      )
                    }
                  >
                    {people.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.role})
                      </option>
                    ))}
                  </Select>
                </div>
              )}
              <div className="p-4 rounded-xl border" style={{ borderColor: brand.border }}>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={selectedEmployee.photo}
                    alt={selectedEmployee.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium">{selectedEmployee.name}</div>
                    <div className="text-xs text-gray-500">
                      {selectedEmployee.role}
                    </div>
                  </div>
                </div>
                <div className="text-sm">
                  <p>
                    <strong>Status:</strong>{" "}
                    <Badge tone={status === "Checked In" ? "success" : "default"}>
                      {status}
                    </Badge>
                  </p>
                  <p className="mt-2">
                    <strong>Last Check In:</strong> {lastCheckIn || "N/A"}
                  </p>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button
                    v="primary"
                    onClick={() => handleAttendanceAction("checkIn")}
                    disabled={status === "Checked In"}
                  >
                    Check In
                  </Button>
                  <Button
                    v="outline"
                    onClick={() => handleAttendanceAction("checkOut")}
                    disabled={status !== "Checked In"}
                  >
                    Check Out
                  </Button>
                </div>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
                <MapPin size={18} /> Last Recorded Location
              </h3>
              <div className="p-3 rounded-xl border" style={{ borderColor: brand.border }}>
                <p className="text-sm text-gray-500 mb-2">
                  {selectedEmployee.name}'s last recorded location on{" "}
                  {selectedEmployee.attendance[0].date}:
                </p>
                <img
                  src={`https://placehold.co/400x250/E9F3FF/00205B?text=Location+Map`}
                  alt="Map"
                  className="w-full rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Coordinates: {selectedEmployee.attendance[0].location}
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
      {role === "hr_manager" && (
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardBody>
              <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
                <CalendarCheck size={18} /> Today's Check-ins
              </h3>
              {todaysCheckIns.length > 0 ? (
                <ul className="space-y-2 text-sm max-h-48 overflow-y-auto">
                  {todaysCheckIns.map((c) => (
                    <li key={c.employeeId} className="p-2 border-b" style={{ borderColor: brand.border }}>
                      <div className="font-medium">{c.name}</div>
                      <div className="text-xs text-gray-500">
                        Time: {c.time} | Type: {c.type}
                      </div>
                      <div className="text-xs text-gray-400">
                        Location: {c.location}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">
                  No one has checked in yet today.
                </p>
              )}
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
                <Moon size={18} /> Employees on Late Shift
              </h3>
              <ul className="space-y-2 max-h-48 overflow-y-auto">
                {lateShiftEmployees.map((p) => (
                  <li key={p.id} className="p-2 rounded-xl border flex items-center justify-between" style={{ borderColor: brand.border }}>
                    <div className="flex items-center gap-2">
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-sm font-medium">{p.name}</div>
                        <div className="text-xs text-gray-500">{p.role}</div>
                      </div>
                    </div>
                    <Badge tone="info">Scheduled Late</Badge>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  );
}

export default Attendance;