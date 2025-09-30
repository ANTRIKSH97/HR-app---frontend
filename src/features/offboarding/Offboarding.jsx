import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";  
import { Plus, Laptop, User2, ShieldCheck, Upload, CalendarDays } from "lucide-react";
import { brand } from "../../lib/config.jsx"; 
import InitiateOffboardingModal from "./InitiateOffboardingModal.jsx";
import { people } from "../../lib/data.js";

const generateNewId = () => `EMP-${Math.floor(100 + Math.random() * 99)}`;

function Offboarding() {
  const [offboardingList, setOffboardingList] = useState([
    {
      id: "EMP-198",
      name: "John Doe",
      role: "Sales Executive",
      lastDay: "2025-08-20",
      status: "Finance Pending",
      progress: 75,
      checklist: {
        "Device Return": true,
        "Access Revocation": true,
        "Final Settlement": false,
        "Experience Letter": false,
      },
    },
    {
      id: "EMP-155",
      name: "Jane Smith",
      role: "Marketing Intern",
      lastDay: "2025-09-05",
      status: "Manager Pending",
      progress: 25,
      checklist: {
        "Device Return": true,
        "Access Revocation": false,
        "Final Settlement": false,
        "Experience Letter": false,
      },
    },
  ]);
  const [checklistModalFor, setChecklistModalFor] = useState(null);
  const [isInitiating, setIsInitiating] = useState(false);

  const employeeForModal = useMemo(
    () => offboardingList.find((j) => j.id === checklistModalFor),
    [offboardingList, checklistModalFor]
  );
   const handleSaveOffboarding = (formData) => {
    const newProcess = {
      ...formData,
      id: generateNewId(),
      progress: 10, // Initial progress
      checklist: { "Device Return": false, "Access Revocation": false, "Final Settlement": false, "Experience Letter": false },
    };
    setOffboardingList(prev => [newProcess, ...prev]);
    setIsInitiating(false); // Modal band karo
    alert(`Offboarding process for ${newProcess.name} has been initiated.`);
  };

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
                  <th className="py-2 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {offboardingList.map((j) => (
                  <tr
                    key={j.id}
                    className="border-t"
                    style={{ borderColor: brand.border }}
                  >
                    <td className="py-2 pr-4">
                      <div className="font-medium">{j.name}</div>
                      <div className="text-xs text-gray-400">{j.role}</div>
                    </td>
                    <td className="py-2 pr-4">{j.lastDay}</td>
                    <td className="py-2 pr-4">
                      <Badge tone="warn">{j.status}</Badge>
                    </td>
                    <td className="py-2 pr-4">
                      <div className="w-40 h-2 rounded-full bg-gray-200">
                        <div
                          className="h-full"
                          style={{
                            width: `${j.progress}%`,
                            background: brand.primary,
                          }}
                        />
                      </div>
                    </td>
                    <td className="py-2 pr-4">
                      <Button
                        v="outline"
                        onClick={() => setChecklistModalFor(j.id)}
                      >
                        View Checklist
                      </Button>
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