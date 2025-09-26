import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
// import { MapPin, CalendarCheck, Moon, plus } from "lucide-react";
import SimpleHeader from "../../components/shared/SimpleHeader";  
import { Plus, Laptop, User2, ShieldCheck, Upload, CalendarDays } from "lucide-react";
import { brand } from "../../lib/config.jsx";
import AddJoinerModal from "./AddJoinerModal.jsx";

const generateNewId = () => `EMP-${Math.floor(224 + Math.random() * 100)}`;



function OnboardingEnhanced() {
  const [tab, setTab] = useState("joiners");
  const [joiners, setJoiners] = useState([
    {
      id: "EMP-221",
      name: "Hassan Ali",
      role: "Property Consultant",
      doj: "2025-09-01",
      manager: "Madhu Kumar",
      status: "HR Pending",
      progress: 40,
      checklist: {
        "Offer Acceptance": true,
        "Equipment Handover": true,
        "Policy Briefing": false,
        "Day-1 Orientation": false,
        "Account Provisioning": false,
      },
      docs: { passport: true, visa: true, contract: false, emiratesId: false },
      policies: { conduct: true, privacy: false, safety: false },
    },
    {
      id: "EMP-222",
      name: "Fatima Noor",
      role: "Leasing Agent",
      doj: "2025-09-10",
      manager: "Madhu Kumar",
      status: "IT Pending",
      progress: 50,
      checklist: {
        "Offer Acceptance": true,
        "Equipment Handover": true,
        "Policy Briefing": true,
        "Day-1 Orientation": false,
        "Account Provisioning": false,
      },
      docs: { passport: true, visa: false, contract: true, emiratesId: false },
      policies: { conduct: true, privacy: true, safety: false },
    },
    {
      id: "EMP-223",
      name: "Carlos Gomez",
      role: "Sales Executive",
      doj: "2025-09-15",
      manager: "Madhu Kumar",
      status: "HR Pending",
      progress: 20,
      checklist: {
        "Offer Acceptance": true,
        "Equipment Handover": false,
        "Policy Briefing": false,
        "Day-1 Orientation": false,
        "Account Provisioning": false,
      },
      docs: {
        passport: false,
        visa: false,
        contract: false,
        emiratesId: false,
      },
      policies: { conduct: false, privacy: false, safety: false },
    },
  ]);
  const [checklistModalFor, setChecklistModalFor] = useState(null);
  const [isAddingJoiner, setIsAddingJoiner] = useState(false);
  const employeeForModal = useMemo(
    () => joiners.find((j) => j.id === checklistModalFor),
    [joiners, checklistModalFor]
  );
  const handleSaveJoiner = (newJoinerData) => {
    const newJoiner = {
      ...newJoinerData,
      id: generateNewId(),
      progress: 5, // Initial progress
      // Default empty objects for other properties
      checklist: { "Offer Acceptance": true, "Equipment Handover": false, "Policy Briefing": false, "Day-1 Orientation": false, "Account Provisioning": false },
      docs: {},
      policies: {}
    };
    // Naye joiner ko list mein sabse upar add karein
    setJoiners(prev => [newJoiner, ...prev]);
    setIsAddingJoiner(false); // Modal band karo
    alert(`New joiner ${newJoiner.name} has been added.`);
  };

  const updateChecklist = (employeeId, key, value) => {
    setJoiners((prev) =>
      prev.map((j) => {
        if (j.id === employeeId) {
          const newChecklist = { ...j.checklist, [key]: value };
          const total = Object.keys(newChecklist).length;
          const completed = Object.values(newChecklist).filter(Boolean).length;
          const newProgress = Math.round((completed / total) * 100);
          return { ...j, checklist: newChecklist, progress: newProgress };
        }
        return j;
      })
    );
  };

  return (
    <>
      <div className="space-y-6">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <SimpleHeader title="Onboarding Center" />
              <div className="flex gap-2">
              {/* Step 4: Button par onClick event add karein */}
                <Button onClick={() => setIsAddingJoiner(true)}>
                  <Plus size={16} className="inline mr-1" />
                  Add Joiner
                </Button>
                {/* <Button v="outline">
                  <Plus size={16} className="inline mr-1" />
                </Button>  */}
              </div>
            </div>
            <div
              className="mt-4 flex gap-2 overflow-x-auto border-b"
              style={{ borderColor: brand.border }}
            >
              {[
                "joiners",
                "checklist",
                "equipment",
                "documents",
                "orientation",
                "policies",
              ].map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`px-3 pb-2 text-sm border-b-2 ${
                    tab === k
                      ? "font-semibold border-red-500 text-red-500"
                      : "border-transparent text-gray-500"
                  }`}
                >
                  {k[0].toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
          </CardBody>
        </Card>

        {tab === "joiners" && (
          <Card>
            <CardBody>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500">
                      <th className="py-2 pr-4">Employee</th>
                      <th className="py-2 pr-4">DOJ</th>
                      <th className="py-2 pr-4">Manager</th>
                      <th className="py-2 pr-4">Status</th>
                      <th className="py-2 pr-4">Progress</th>
                      <th className="py-2 pr-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {joiners.map((j) => (
                      <tr
                        key={j.id}
                        className="border-t"
                        style={{ borderColor: brand.border }}
                      >
                        <td className="py-2 pr-4">
                          <div className="font-medium">{j.name}</div>
                          <div className="text-xs text-gray-400">{j.role}</div>
                        </td>
                        <td className="py-2 pr-4">{j.doj}</td>
                        <td className="py-2 pr-4">{j.manager}</td>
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
        )}
        {tab === "checklist" && (
          <Card>
            <CardBody>
              <h3
                className="font-semibold mb-3"
                style={{ color: brand.primary }}
              >
                Standard Onboarding Checklist
              </h3>
              <ul className="grid md:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {[
                  { task: "Send offer & e-sign package", owner: "HR" },
                  { task: "Create email & CRM accounts", owner: "IT" },
                  { task: "Equipment handover (laptop, SIM)", owner: "Admin" },
                  { task: "Day-1 orientation (agenda attached)", owner: "HR" },
                  { task: "Compliance briefing (RERA, H&S)", owner: "HR" },
                  {
                    task: "Buddy assignment & 30-60-90 plan",
                    owner: "Manager",
                  },
                  { task: "Add to workgroup chats", owner: "Manager" },
                  { task: "Schedule introductory meetings", owner: "Manager" },
                ].map((item, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-xl border flex items-center justify-between"
                    style={{ borderColor: brand.border }}
                  >
                    <div>
                      <div className="font-medium">{item.task}</div>
                      <div className="text-xs text-gray-500">
                        Owner: {item.owner}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        )}
        {tab === "equipment" && (
          <Card>
            <CardBody>
              <h3
                className="font-semibold mb-3"
                style={{ color: brand.primary }}
              >
                Equipment & Access Handover
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {joiners.map((j) => (
                  <div
                    key={j.id}
                    className="p-4 rounded-xl border"
                    style={{ borderColor: brand.border }}
                  >
                    <div className="font-medium mb-2">{j.name}</div>
                    <div className="space-y-2 text-sm">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.checklist["Equipment Handover"]}
                          readOnly
                        />{" "}
                        <Laptop size={14} className="inline mr-1" /> Laptop &
                        SIM
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.checklist["Account Provisioning"]}
                          readOnly
                        />{" "}
                        <User2 size={14} className="inline mr-1" /> CRM/Email
                        Access
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.checklist["Access Card"]}
                          readOnly
                        />{" "}
                        <ShieldCheck size={14} className="inline mr-1" /> Access
                        Card
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
        {tab === "documents" && (
          <Card>
            <CardBody>
              <h3
                className="font-semibold mb-3"
                style={{ color: brand.primary }}
              >
                Required Documents Status
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {joiners.map((j) => (
                  <div
                    key={j.id}
                    className="p-4 rounded-xl border"
                    style={{ borderColor: brand.border }}
                  >
                    <div className="font-medium mb-2">{j.name}</div>
                    <div className="space-y-2 text-sm">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.docs.passport}
                          readOnly
                        />{" "}
                        Passport Copy
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" checked={j.docs.visa} readOnly />{" "}
                        Visa Copy
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.docs.contract}
                          readOnly
                        />{" "}
                        Signed Contract
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.docs.emiratesId}
                          readOnly
                        />{" "}
                        Emirates ID Copy
                      </label>
                    </div>
                    <Button v="outline" c="text-xs py-1 px-2 mt-3">
                      <Upload size={12} className="inline mr-1" /> Upload File
                    </Button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
        {tab === "orientation" && (
          <Card>
            <CardBody>
              <h3
                className="font-semibold mb-3"
                style={{ color: brand.primary }}
              >
                Orientation Planner
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div
                  className="p-4 rounded-xl border"
                  style={{ borderColor: brand.border }}
                >
                  <div className="font-medium text-gray-800 mb-3">
                    Schedule New Session
                  </div>
                  <div className="grid gap-3 text-sm">
                    <Input placeholder="Title (e.g., Welcome, CRM Training)" />
                    <div className="grid grid-cols-2 gap-2">
                      <Input type="date" /> <Input type="time" />
                    </div>
                    <Select>
                      <option>HR</option>
                      <option>IT</option>
                      <option>Manager</option>
                    </Select>
                    <Button>
                      <CalendarDays size={14} className="inline mr-1" />
                      Add to Calendar
                    </Button>
                  </div>
                </div>
                <div
                  className="p-4 rounded-xl border"
                  style={{ borderColor: brand.border }}
                >
                  <div className="font-medium text-gray-800 mb-3">
                    Upcoming Sessions
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li
                      className="p-2 rounded-lg border bg-gray-50"
                      style={{ borderColor: brand.border }}
                    >
                      Welcome & Company Intro — 02 Sep, 09:30 (HR)
                    </li>
                    <li
                      className="p-2 rounded-lg border bg-gray-50"
                      style={{ borderColor: brand.border }}
                    >
                      CRM/Bitrix24 Basics — 02 Sep, 13:00 (IT)
                    </li>
                    <li
                      className="p-2 rounded-lg border bg-gray-50"
                      style={{ borderColor: brand.border }}
                    >
                      RERA & Trakheesi — 03 Sep, 10:00 (HR)
                    </li>
                  </ul>
                </div>
              </div>
            </CardBody>
          </Card>
        )}
        {tab === "policies" && (
          <Card>
            <CardBody>
              <h3
                className="font-semibold mb-3"
                style={{ color: brand.primary }}
              >
                Policies & Acknowledgements
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Track which new joiners have acknowledged key company policies.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {joiners.map((j) => (
                  <div
                    key={j.id}
                    className="p-4 rounded-xl border"
                    style={{ borderColor: brand.border }}
                  >
                    <div className="font-medium mb-2">{j.name}</div>
                    <div className="space-y-2 text-sm">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.policies.conduct}
                          readOnly
                        />{" "}
                        Code of Conduct
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.policies.privacy}
                          readOnly
                        />{" "}
                        Data Privacy
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={j.policies.safety}
                          readOnly
                        />{" "}
                        Health & Safety
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
      </div>
      {checklistModalFor && (
        <ChecklistModal
          title="Onboarding Checklist"
          employee={employeeForModal}
          onClose={() => setChecklistModalFor(null)}
          onUpdate={updateChecklist}
        />
      )}
      {isAddingJoiner && (
        <AddJoinerModal 
          onSave={handleSaveJoiner}
          onClose={() => setIsAddingJoiner(false)}
        />
      )}
    </>
  );
}

export default OnboardingEnhanced;