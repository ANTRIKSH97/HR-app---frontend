import React, { useState } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Field from "../../components/ui/Field";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { Send } from "lucide-react";

export default function LeaveApplication({ onSubmit, user }) {
  const [form, setForm] = useState({
    type: "Annual",
    start: "",
    end: "",
    reason: "",
  });

  // Demo balances
  const balances = { Annual: 21, Sick: 10, Unpaid: 0 };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }));
  };

  const submit = () => {
    // Basic validation
    if (!form.start || !form.end) {
      alert("Please choose the start and end dates for your leave.");
      return;
    }

    const requestPayload = {
      kind: "Leave Application",
      details: form,
      requestedBy: user.NAME,
      userId: user.ID,
    };

    // Step 1: Console mein saaf-suthra message dikhao
    console.log("--- New Leave Application Request ---");
    console.log("Request Payload:", requestPayload);

    // Step 2: Parent component ko data bhejo
    if (onSubmit) {
      onSubmit(requestPayload);
    }

    // Inform the user
    alert(`Request for ${form.type} Leave has been submitted.`);
  };

  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Leave Application" />
        <div className="grid md:grid-cols-2 gap-4">
          <Field label="Leave Type:">
            <Select
              name="type"
              value={form.type}
              onChange={handleChange}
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
              name="start"
              type="date"
              value={form.start}
              onChange={handleChange}
            />
          </Field>
          <Field label="End Date:">
            <Input
              name="end"
              type="date"
              value={form.end}
              onChange={handleChange}
            />
          </Field>
          <div className="md:col-span-2">
            <Field label="Reason:">
              <Textarea
                name="reason"
                placeholder="Briefly state the reason for your leave..."
                value={form.reason}
                onChange={handleChange}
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
