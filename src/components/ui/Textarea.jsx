
import { brand } from '../../lib/config';
import React from 'react';

export const Textarea = ({ c = "", ...p }) => (
  <textarea
    className={`w-full rounded-xl px-3 py-2 text-sm border bg-white focus:outline-none ${c}`}
    rows={4}
    style={{ borderColor: brand.border, background: brand.surface }}
    {...p}
  />
);

export default Textarea;