import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function EditSensitiveInfoModal({ person, onSave, onClose }) {
  const [formData, setFormData] = useState(person);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const fieldGroups = {
    "Personal Details": [
      { name: "firstName", label: "First Name" },
      { name: "lastName", label: "Last Name" },
      { name: "secondName", label: "Second Name" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Mobile Phone" },
      { name: "dob", label: "Date of Birth", type: "date" },
      { name: "nationality", label: "Nationality" },
      { name: "notificationLang", label: "Notification Language" },
    ],
    "Employment Details": [
      { name: "department", label: "Department" },
      { name: "designation", label: "Designation" },
      { name: "hireDate", label: "Date of Joining", type: "date" },
      { name: "hiredBy", label: "Hired By" },
    ],
    "Legal & ID": [
      { name: "passport", label: "Passport Number" },
      { name: "labourCard", label: "Labour Card Number" },
      { name: "labourExp", label: "Labour Card Expiration", type: "date" },
      { name: "emiratesId", label: "Emirates ID" },
      { name: "emiratesIdExp", label: "Emirates ID Expiration", type: "date" },
      { name: "visa", label: "Employment VISA Number" },
      { name: "visaExp", label: "Visa Expiration Date", type: "date" },
    ],
    "Professional & Access": [
      { name: "reraCard", label: "RERA Card" },
      { name: "reraNum", label: "RERA Number" },
      { name: "emaarReg", label: "Emaar Registration" },
      { name: "damacAccess", label: "DAMAC App Access" },
    ],
    Insurance: [
      { name: "insurance", label: "Insurance" },
      { name: "insuranceCard", label: "Insurance Card Number" },
    ],
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: brand.border }}
        >
          <div className="font-semibold" style={{ color: brand.primary }}>
            Edit Sensitive Info: {person.name}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg border"
            style={{ borderColor: brand.border }}
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">
          {Object.entries(fieldGroups).map(([groupTitle, fields]) => (
            <div key={groupTitle} className="mb-6">
              <h3
                className="text-lg font-semibold mb-3 border-b pb-2"
                style={{ color: brand.primary, borderColor: brand.border }}
              >
                {groupTitle}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {fields.map((field) => (
                  <Field key={field.name} label={field.label}>
                    <Input
                      name={field.name}
                      type={field.type || "text"}
                      value={formData[field.name] || ""}
                      onChange={handleChange}
                    />
                  </Field>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          className="p-4 border-t flex justify-end gap-3"
          style={{ borderColor: brand.border }}
        >
          <Button v="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={() => onSave(formData)}>Save Changes</Button>
        </div>
      </div>
    </div>
  );
}

export default EditSensitiveInfoModal;