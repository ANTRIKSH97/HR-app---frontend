import React, { useState } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { brand } from "../../lib/config.jsx";
import { Edit } from "lucide-react";

function Directory({ role, people, onEdit }) {
  const [q, setQ] = useState("");
  const rows = people.filter(
    (p) =>
      p.name.toLowerCase().includes(q.toLowerCase()) ||
      p.role.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Employee Directory" />
        <Input
          placeholder="Search by name or role..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          c="mb-4"
        />
        <ul className="grid md:grid-cols-2 gap-4">
          {rows.map((p) => (
            <li
              key={p.id}
              className="p-3 rounded-xl border"
              style={{ borderColor: brand.border }}
            >
              <div className="flex items-center gap-3">
                <img
                  src={p.photo}
                  alt={p.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-gray-500">
                    {p.role} | {p.department}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    DOJ: {p.hireDate}
                  </div>
                   <div className="text-xs text-gray-400 mt-1">
                    Team: {p?.team || 'N/A'}
                  </div>
                </div>
              </div>
              {role === "hr_manager" && (
                <div
                  className="mt-3 p-2 rounded-lg text-xs"
                  style={{
                    background: brand.panel,
                    border: `1px solid ${brand.border}`,
                  }}
                >
                  <div className="flex justify-between items-center">
                    <strong style={{ color: brand.primary }}>HR Notes:</strong>
                    <Button
                      v="subtle"
                      c="py-1 px-2 text-xs"
                      onClick={() => onEdit(p)}
                    >
                      <Edit size={12} className="inline mr-1" />
                      Edit Sensitive Info
                    </Button>
                  </div>
                  <p className="text-gray-600 mt-1">{p.compensationNotes}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
}

export default Directory;