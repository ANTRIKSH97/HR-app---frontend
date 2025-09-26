import React from 'react';
import { brand } from '../../lib/config';

const Field = ({ label, required, children, hint }) => (
  <label className="text-sm block">
    <div className="mb-1 text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </div>
    {children}
    {hint && <div className="text-xs text-gray-400 mt-1">{hint}</div>}
  </label>
);

export default Field;