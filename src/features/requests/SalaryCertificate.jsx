import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function SalaryCertificate({ onSubmit, user }) {
  const [form, setForm] = useState({
    addressTo: "",
    responsible: "Natalia Panaskina",
    purpose: "",
  });
  const submit = () => {
    if (!form.addressTo || !form.responsible) {
      alert("Please fill required fields");
      return;
    }
    onSubmit({
      kind: "Salary Certificate",
      assignee: form.responsible,
      details: form,
    });
  };
  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Salary Certificate" />
        <div className="grid gap-4">
          <Field label="Address To:" required>
            <Input
              placeholder="Enter the recipient address"
              value={form.addressTo}
              onChange={(e) => setForm({ ...form, addressTo: e.target.value })}
            />
          </Field>
          <Field label="Responsible Person:" required>
            <Select
              value={form.responsible}
              onChange={(e) =>
                setForm({ ...form, responsible: e.target.value })
              }
            >
              {people
                .filter((p) => /HR/.test(p.role))
                .map((p) => (
                  <option key={p.id}>{p.name}</option>
                ))}
            </Select>
          </Field>
          <Field label="Purpose:">
            <Textarea
              placeholder="Enter the purpose of the certificate"
              value={form.purpose}
              onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            />
          </Field>
          <div className="flex justify-end">
            <Button onClick={submit}>
              <Send size={16} className="inline mr-1" />
              Request Certificate
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default SalaryCertificate;