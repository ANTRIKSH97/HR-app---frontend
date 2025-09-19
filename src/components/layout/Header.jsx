import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

export default function SimpleHeader({ title }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center"
        style={{ background: brand.primary }}
      >
        <span className="text-white font-bold">SP</span>
      </div>
      <h2 className="text-xl font-semibold" style={{ color: brand.primary }}>
        {title}
      </h2>
      <span
        className="ml-auto text-xs px-2 py-1 rounded"
        style={{ background: brand.accentRed, color: "#fff" }}
      >
        Springfield
      </span>
    </div>
  );
}