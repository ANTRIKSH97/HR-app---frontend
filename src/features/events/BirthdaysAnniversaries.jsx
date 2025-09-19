import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

export default function BirthdaysAnniversaries({ people, onSendWishes }) {
  const today = new Date();
  const upcomingBirthdays = useMemo(
    () =>
      people
        .filter((p) => p.dob)
        .map((p) => ({
          ...p,
          nextDate: new Date(
            today.getFullYear(),
            new Date(p.dob).getMonth(),
            new Date(p.dob).getDate()
          ),
        }))
        .sort((a, b) => a.nextDate - b.nextDate)
        .slice(0, 5),
    [people]
  );
  const upcomingAnniversaries = useMemo(
    () =>
      people
        .filter((p) => p.hireDate)
        .map((p) => ({
          ...p,
          nextDate: new Date(
            today.getFullYear(),
            new Date(p.hireDate).getMonth(),
            new Date(p.hireDate).getDate()
          ),
          years: today.getFullYear() - new Date(p.hireDate).getFullYear(),
        }))
        .sort((a, b) => a.nextDate - b.nextDate)
        .slice(0, 5),
    [people]
  );
  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Birthdays & Anniversaries" />
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3
              className="font-semibold mb-3 flex items-center gap-2"
              style={{ color: brand.primary }}
            >
              <Gift size={18} /> Upcoming Birthdays
            </h3>
            <ul className="space-y-3">
              {upcomingBirthdays.map((p) => (
                <li
                  key={p.id}
                  className="p-3 rounded-xl border flex items-center gap-3"
                  style={{ borderColor: brand.border }}
                >
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.role}</div>
                    <div className="text-xs" style={{ color: brand.accentRed }}>
                      {p.nextDate.toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                  <Button
                    v="subtle"
                    className="ml-auto"
                    onClick={() =>
                      onSendWishes({ person: p, type: "birthday" })
                    }
                  >
                    Send Wishes
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3
              className="font-semibold mb-3 flex items-center gap-2"
              style={{ color: brand.primary }}
            >
              <Briefcase size={18} /> Work Anniversaries
            </h3>
            <ul className="space-y-3">
              {upcomingAnniversaries.map((p) => (
                <li
                  key={p.id}
                  className="p-3 rounded-xl border flex items-center gap-3"
                  style={{ borderColor: brand.border }}
                >
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-xs text-gray-500">{p.role}</div>
                    <div className="text-xs" style={{ color: brand.accentRed }}>
                      {p.nextDate.toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      ({p.years} years)
                    </div>
                  </div>
                  <Button
                    v="subtle"
                    className="ml-auto"
                    onClick={() =>
                      onSendWishes({ person: p, type: "anniversary" })
                    }
                  >
                    Send Wishes
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}