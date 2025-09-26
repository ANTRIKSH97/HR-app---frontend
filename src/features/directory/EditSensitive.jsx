import React, { useState } from 'react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Field from '../ui/Field';
import { brand } from '../../lib/config.jsx';
import { X, Save } from 'lucide-react';
import Textarea from '../ui/Textarea';

export default function EditSensitiveInfoModal({ person, onSave, onClose }) {
  const [formData, setFormData] = useState(person);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // --- YAHAN BADLAV KIYA GAYA HAI ---
  const handleSave = () => {
    console.log("--- Updating Sensitive Info ---");
    console.log("Updated Data Payload for " + person.name + ":", formData);
    onSave(formData);
  };

  const fieldGroups = {
    "Personal Details": [
      { name: "name", label: "Full Name" },
      { name: "email", label: "Email" },
      { name: "phone", label: "Mobile Phone" },
      { name: "dob", label: "Date of Birth", type: "date" },
    ],
    "Employment Details": [
      { name: "department", label: "Department" },
      { name: "role", label: "Designation" },
      { name: "hireDate", label: "Date of Joining", type: "date" },
      { name: "manager", label: "Manager" },
    ],
    "HR Information": [
        { name: "compensationNotes", label: "HR Notes", type: "textarea" },
    ]
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold text-lg" style={{ color: brand.primary }}>
            Edit Sensitive Info: {person.name}
          </h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <X size={20} />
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
                    {field.type === 'textarea' ? (
                       <Textarea
                        name={field.name}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        rows={3}
                      />
                    ) : (
                      <Input
                        name={field.name}
                        type={field.type || "text"}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                      />
                    )}
                  </Field>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
          <Button v="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save size={16} className="inline mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

