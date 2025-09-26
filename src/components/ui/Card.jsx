import React from 'react';
import { brand } from '../../lib/config';

export const Card = ({ c = "", children, ...p }) => (
  <div
    className={`rounded-2xl bg-white border shadow-sm ${c}`}
    style={{ borderColor: brand.border }}
    {...p}
  >
    {children}
  </div>
);

export const CardBody = ({ c = "", children }) => (
  <div className={`p-5 ${c}`}>{children}</div>
);
export const Button = ({ c = "", v = "primary", children, ...p }) => {
  const base =
    "px-4 py-2 rounded-xl text-sm font-medium transition focus:outline-none focus:ring-2 whitespace-nowrap";
  const styles = {
    primary: { background: brand.primary, color: "#fff" },
    outline: {
      background: "#fff",
      color: brand.primary,
      border: `1px solid ${brand.border}`,
    },
    subtle: {
      background: brand.panel,
      color: brand.text,
      border: `1px solid ${brand.border}`,
    },
    danger: { background: brand.danger, color: "#fff" },
  };
  return (
    <button className={`${base} ${c}`} style={styles[v]} {...p}>
      {children}
    </button>
  );
};

export default {Card, CardBody, Button};