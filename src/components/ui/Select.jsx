import { brand } from '../../lib/config';
import React from 'react';

const Select = ({ c = "", children, ...p }) => (
  <select
    className={`w-full rounded-xl px-3 py-2 text-sm border bg-white focus:outline-none ${c}`}
    style={{ borderColor: brand.border, background: brand.surface }}
    {...p}
  >
    {children}
  </select>
);

export default Select;