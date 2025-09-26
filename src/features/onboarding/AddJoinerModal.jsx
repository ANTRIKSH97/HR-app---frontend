import React, { useState } from 'react';
import { Card, CardBody } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Field from '../../components/ui/Field';
import { brand } from '../../lib/config.jsx';
import { Save, X } from 'lucide-react';

// Yeh component 2 functions leta hai: onSave aur onClose
function AddJoinerModal({ onSave, onClose }) {
  const [joinerData, setJoinerData] = useState({
    name: '',
    doj: '',
    manager: '',
    status: '', // Default status
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setJoinerData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!joinerData.name || !joinerData.doj || !joinerData.manager) {
      alert('Please fill all fields');
      return;
    }
    onSave(joinerData);
  };

  return (
    // Popup ka background
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      {/* Asli Modal Card */}
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        {/* Modal Header */}
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: brand.border }}
        >
          <h3 className="font-semibold text-lg" style={{ color: brand.primary }}>
            Add New Joiner
          </h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body (Form) */}
        <div className="p-6 space-y-4 overflow-y-auto">
          <Field label="Employee Name">
            <Input 
              name="name" 
              placeholder="Name"
              value={joinerData.name}
              onChange={handleChange}
            />
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Date of Joining">
              <Input 
                name="doj" 
                type="date"
                value={joinerData.doj}
                onChange={handleChange}
              />
            </Field>
            <Field label="Manager">
              <Select
                name="manager"
                value={joinerData.manager}
                onChange={handleChange}
              >
                <option value="">Select Manager</option>
                <option>Madhu Kumar</option>
                <option>Natalia Panaskina</option>
                <option>Director</option>
              </Select>
            </Field>
          </div>
          <Field label="Initial Status">
            <Select
              name="status"
              value={joinerData.status}
              onChange={handleChange}
            >
              <option>HR Pending</option>
              <option>IT Pending</option>
              <option>Manager Pending</option>
            </Select>
          </Field>
        </div>

        {/* Modal Footer (Buttons) */}
        <div
          className="p-4 border-t flex justify-end gap-3 bg-gray-50 rounded-b-2xl"
          style={{ borderColor: brand.border }}
        >
          <Button v="outline" onClick={onClose}>
            Cancel
          </Button>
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