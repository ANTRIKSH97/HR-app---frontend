import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function ChecklistModal({ title, employee, onClose, onUpdate }) {
  if (!employee) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl border"
        style={{ borderColor: brand.border }}
      >
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: brand.border }}
        >
          <div className="font-semibold" style={{ color: brand.primary }}>
            {title}: {employee.name}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg border"
            style={{ borderColor: brand.border }}
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5">
          <ul className="space-y-3">
            {Object.entries(employee.checklist).map(([key, value]) => (
              <li key={key}>
                <label className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) =>
                      onUpdate(employee.id, key, e.target.checked)
                    }
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>{key}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-end">
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChecklistModal;