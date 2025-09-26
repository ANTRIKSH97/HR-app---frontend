import React, { useState } from 'react';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Field from '../../components/ui/Field';
import { brand } from '../../lib/config.jsx';
import { Save, X } from 'lucide-react';

function AddJoinerModal({ onSave, onClose }) {
  const [joinerData, setJoinerData] = useState({
    name: '',
    role: '',
    department: '',
    email: '',
    phone: '',
    doj: '',
    manager: '',
    status: 'HR Pending',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJoinerData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!joinerData.name || !joinerData.doj || !joinerData.manager) {
      alert('Please fill at least Name, DOJ, and Manager.');
      return;
    }
    
    // --- YEH NAYA BADLAV HAI ---
    // Step 1: Console mein saaf-suthra message dikhao
    console.log("--- New Joiner Data ---");
    console.log("Payload to be sent:", joinerData);

    // Step 2: Parent component ko data bhejo
    onSave(joinerData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        {/* Modal Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold text-lg" style={{ color: brand.primary }}>
            Add New Joiner
          </h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body (Form) */}
        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Employee Name">
              <Input name="name" placeholder="e.g., John Doe" value={joinerData.name} onChange={handleChange} />
            </Field>
            <Field label="Role">
              <Input name="role" placeholder="e.g., Sales Executive" value={joinerData.role} onChange={handleChange} />
            </Field>
          </div>
          <Field label="Department">
            <Select name="department" value={joinerData.department} onChange={handleChange}>
              <option value="">Select Department</option>
              <option>Agents</option>
              <option>Marketing</option>
              <option>Leasing</option>
              <option>HR</option>
              <option>Management</option>
            </Select>
          </Field>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Email Address">
              <Input name="email" type="email" placeholder="e.g., john.doe@example.com" value={joinerData.email} onChange={handleChange} />
            </Field>
            <Field label="Phone Number">
              <Input name="phone" placeholder="e.g., +971 50 123 4567" value={joinerData.phone} onChange={handleChange} />
            </Field>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Date of Joining">
              <Input name="doj" type="date" value={joinerData.doj} onChange={handleChange} />
            </Field>
            <Field label="Manager">
              <Select name="manager" value={joinerData.manager} onChange={handleChange}>
                <option value="">Select Manager</option>
                <option>Madhu Kumar</option>
                <option>Natalia Panaskina</option>
                <option>Director</option>
              </Select>
            </Field>
          </div>
          <Field label="Initial Status">
            <Select name="status" value={joinerData.status} onChange={handleChange}>
              <option>HR Pending</option>
              <option>IT Pending</option>
              <option>Manager Pending</option>
            </Select>
          </Field>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t flex justify-end gap-3 bg-gray-50 rounded-b-2xl">
          <Button v="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>
            <Save size={16} className="inline mr-2" />
            Add Joiner
          </Button>
        </div>
      </div>
    </div>
  );
}

export default AddJoinerModal;