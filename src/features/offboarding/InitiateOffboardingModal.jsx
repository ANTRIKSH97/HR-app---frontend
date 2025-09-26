import React, { useState } from 'react';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Field from '../../components/ui/Field';
import { brand } from '../../lib/config.jsx';
import { Save, X } from 'lucide-react';

function InitiateOffboardingModal({ employees, onSave, onClose }) {
  const [formData, setFormData] = useState({
    employeeId: '',
    lastDay: '',
    status: 'Manager Pending', // Default status
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!formData.employeeId || !formData.lastDay) {
      alert('Please select an employee and their last day.');
      return;
    }
    
    const selectedEmployee = employees.find(emp => String(emp.id) === formData.employeeId);
    const payload = { ...formData, name: selectedEmployee.name, role: selectedEmployee.role };

    // --- YEH NAYA BADLAV HAI ---
    // Step 1: Console mein saaf-suthra message dikhao
    console.log("--- New Offboarding Initiation ---");
    console.log("Payload to be sent:", payload);
    
    // Step 2: Parent component ko data bhejo
    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        {/* Modal Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold text-lg" style={{ color: brand.primary }}>
            Initiate Employee Offboarding
          </h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body (Form) */}
        <div className="p-6 space-y-4">
          <Field label="Select Employee">
            <Select name="employeeId" value={formData.employeeId} onChange={handleChange}>
              <option value="">Select an employee...</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.role})</option>
              ))}
            </Select>
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Last Working Day">
              <Input name="lastDay" type="date" value={formData.lastDay} onChange={handleChange} />
            </Field>
            <Field label="Initial Status">
              <Select name="status" value={formData.status} onChange={handleChange}>
                <option>Manager Pending</option>
                <option>HR Pending</option>
                <option>Finance Pending</option>
              </Select>
            </Field>
          </div>
        </div>

        {/* Modal Footer (Buttons) */}
        <div className="p-4 border-t flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
          <Button v="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>
            <Save size={16} className="inline mr-2" />
            Initiate
          </Button>
        </div>
      </div>
    </div>
  );
}

export default InitiateOffboardingModal;