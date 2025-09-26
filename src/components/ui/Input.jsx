import { brand } from '../../lib/config';
import React from 'react';

const Input = ({ c = "", ...p }) => (
  <input
    className={`w-full rounded-xl px-3 py-2 text-sm border focus:outline-none ${c}`}
    style={{ borderColor: brand.border, background: brand.surface }}
    {...p}
  />
);

export default Input;