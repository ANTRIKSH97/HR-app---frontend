import React from 'react';
import { brand } from '../../lib/config';

export const Badge = ({ tone = "default", children }) => {
  const map = {
    default: brand.panel,
    info: brand.primaryLight,
    success: "#EBFBF5",
    danger: "#FEF2F2",
    warn: brand.primaryLight,
  };
  const col = {
    default: brand.text,
    info: brand.primary,
    success: "#065F46",
    danger: "#991B1B",
    warn: brand.accentRed,
  }[tone];
  return (
    <span
      className="px-2 py-1 text-xs rounded-full font-medium"
      style={{ background: map[tone], color: col }}
    >
      {children}
    </span>
  );
};

export default Badge;