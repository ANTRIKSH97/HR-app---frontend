import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function LeaveApplication({ onSubmit, user }) {
  const [form, setForm] = useState({
    type: "Annual",
    start: "",
    end: "",
    reason: "",
  });
  const balances = { Annual: 21, Sick: 10, Unpaid: 0 };
  const submit = () => {
    if (!form.start || !form.end) {
      alert("Please choose dates");
      return;
    }
    onSubmit({ kind: "Leave Application", details: form });
  };
  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Leave Application" />
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Leave Type:">
            <Select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option>Annual</option>
              <option>Sick</option>
              <option>Unpaid</option>
            </Select>
            <div className="text-xs text-gray-500 mt-1">
              Balance: {balances[form.type]} days
            </div>
          </Field>
          <div />
          <Field label="Start Date:">
            <Input
              type="date"
              value={form.start}
              onChange={(e) => setForm({ ...form, start: e.target.value })}
            />
          </Field>
          <Field label="End Date:">
            <Input
              type="date"
              value={form.end}
              onChange={(e) => setForm({ ...form, end: e.target.value })}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Reason:">
              <Textarea
                placeholder="Why do you need leave?"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
              />
            </Field>
          </div>
          <div className="md:col-span-2 flex justify-end">
            <Button onClick={submit}>
              <Send size={16} className="inline mr-1" />
              Submit Leave Request
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default LeaveApplication;