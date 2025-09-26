import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function VacationList({ vacations, people }) {
  const currentVacations = useMemo(() => {
    const today = new Date();
    return vacations
      .filter((v) => new Date(v.start) <= today && new Date(v.end) >= today)
      .map((v) => ({
        ...v,
        employee: people.find((p) => p.id === v.employeeId),
      }));
  }, [vacations, people]);

  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Vacation & Leave List" />
        <h3
          className="font-semibold mb-3 flex items-center gap-2"
          style={{ color: brand.primary }}
        >
          <Plane size={18} /> Currently on Leave
        </h3>
        {currentVacations.length > 0 ? (
          <ul className="space-y-3">
            {currentVacations.map((v) => (
              <li
                key={v.employee.id}
                className="p-3 rounded-xl border flex items-center gap-3"
                style={{ borderColor: brand.border }}
              >
                <img
                  src={v.employee.photo}
                  alt={v.employee.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">{v.employee.name}</div>
                  <div className="text-xs text-gray-500">{v.employee.role}</div>
                  <div className="text-xs" style={{ color: brand.accentRed }}>
                    Back on{" "}
                    {new Date(v.end).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>
                <Badge tone="info" className="ml-auto">
                  {v.type} Leave
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">
            Everyone is currently in the office.
          </p>
        )}
      </CardBody>
    </Card>
  );
}

export default VacationList;