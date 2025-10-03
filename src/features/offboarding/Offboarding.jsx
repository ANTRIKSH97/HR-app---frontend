import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import SimpleHeader from "../../components/shared/SimpleHeader";
import Button from "../../components/ui/Button";
import { Plus } from "lucide-react";
import { brand } from "../../lib/config";
import InitiateOffboardingModal from "./InitiateOffboardingModal";
import { createOffboardingProcess, getAllOffboardingProcesses, getAllUsers } from "../../lib/api";
import Badge from "../../components/ui/Badge";
import { people } from "../../lib/data";

// This component now handles the main logic for fetching and creating offboarding processes.
function Offboarding() {
  const [offboardingList, setOffboardingList] = useState([]);
  const [allUsers, setAllUsers] = useState([]); // State to hold the list of all users for the dropdown
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isInitiating, setIsInitiating] = useState(false);
  const [checklistModalFor, setChecklistModalFor] = useState(null);

  // 1. Data fetching logic is now in a reusable function
  const fetchData = async () => {
    // We don't set loading to true here on refetch, to avoid a full screen loader
    try {
      const [processes, users] = await Promise.all([
        getAllOffboardingProcesses(),
        getAllUsers(),
      ]);

      const userMap = users.reduce((acc, user) => {
        // Use the correct identifier from your user data (e.g., bitrix_id or id)
        acc[user.bitrix_id || user.id] = user.name;
        return acc;
      }, {});

      const combinedData = processes.map(process => ({
        ...process,
        name: userMap[process.user_bitrix_id] || `ID: ${process.user_bitrix_id}`,
      }));

      setOffboardingList(combinedData);
      setAllUsers(users); // Save the full user list for the modal
    } catch (err) {
      console.error("Failed to fetch data:", err);
      setError("Could not load data. Please try again later.");
    } finally {
      // Ensure loading is turned off only on the initial load
      if (isLoading) setIsLoading(false);
    }
  };

  // 2. useEffect now just calls the fetchData function on initial component load
  useEffect(() => {
    fetchData();
  }, []); // Runs only once

  // 3. handleSaveOffboarding is now an async function that calls the API
  const handleSaveOffboarding = async (formData) => {
    try {
      // Call the API to create the new process in the database
      await createOffboardingProcess(formData);
      
      // Close the modal
      setIsInitiating(false); 
      
      // ✅ Refresh the list from the server to show the new entry
      await fetchData(); 
      
    } catch (err) {
      console.error("Failed to initiate offboarding:", err);
      alert(`Error: ${err.message || "Could not initiate offboarding process."}`);
    }
  };

  // This logic for the checklist modal remains the same
  const employeeForModal = useMemo(
    () => offboardingList.find((j) => j.id === checklistModalFor),
    [offboardingList, checklistModalFor]
  );

  // This function remains for local checklist updates
  const updateChecklist = (employeeId, key, value) => {
    setOffboardingList((prev) =>
      prev.map((e) => {
        if (e.id === employeeId) {
          const newChecklist = { ...e.checklist, [key]: value };
          const total = Object.keys(newChecklist).length;
          const completed = Object.values(newChecklist).filter(Boolean).length;
          const newProgress = Math.round((completed / total) * 100);
          return { ...e, checklist: newChecklist, progress: newProgress };
        }
        return e;
      })
    );
  };

  if (isLoading) {
    return <div>Loading offboarding data...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <>
      <Card>
        <CardBody>
          <SimpleHeader title="Offboarding Center" />
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-600">
            </p>
            <Button onClick={() => setIsInitiating(true)}>
              <Plus size={16} className="inline mr-1" />
              Initiate Offboarding
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500">
                  <th className="py-2 pr-4">Employee</th>
                  <th className="py-2 pr-4">Last Day</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Progress</th>
                  {/* <th className="py-2 pr-4">Actions</th> */}
                </tr>
              </thead>
             <tbody>
                    {offboardingList.map((process) => (
                      <tr
                        key={process.id}
                        className="border-t"
                        style={{ borderColor: brand.border }}
                      >
                        <td className="py-2 pr-4">
                          {/* This is correct, as we added 'name' in our useEffect */}
                          <div className="font-medium">{process.name}</div>
                          {/* 'role' is not available from the API, so I've removed it. */}
                          <div className="text-xs text-gray-400">ID: {process.user_bitrix_id}</div>
                        </td>

                        <td className="py-2 pr-4">
                          {/* Corrected field to 'last_working_day' and added formatting */}
                          {new Date(process.last_working_day).toLocaleDateString()}
                        </td>

                        <td className="py-2 pr-4">
                          {/* This is correct */}
                          <Badge tone="warn">{process.status}</Badge>
                        </td>
                        
                        <td className="py-2 pr-4">
                           {/* This progress bar code is correct */}
                          <div className="w-40 h-2 rounded-full bg-gray-200">
                            <div
                              className="h-full rounded-full" // Added rounded-full for a better look
                              style={{
                                width: `${process.progress}%`,
                                background: brand.primary,
                              }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
      {checklistModalFor && (
        <ChecklistModal
          title="Offboarding Checklist"
          employee={employeeForModal}
          onClose={() => setChecklistModalFor(null)}
          onUpdate={updateChecklist}
        />
      )}
       {isInitiating && (
        <InitiateOffboardingModal 
          employees={people} // Employee list ko modal tak pass karein
          onSave={handleSaveOffboarding}
          onClose={() => setIsInitiating(false)}
        />
      )}
    </>
  );
}

export default Offboarding;