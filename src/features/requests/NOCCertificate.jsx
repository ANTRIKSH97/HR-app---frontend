import React, { useState } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Field from "../../components/ui/Field";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { Send } from "lucide-react";
import { people } from "../../lib/data"; // HRs ki list ke liye

function NOCCertificate({ onSubmit, user }) {
  const [form, setForm] = useState({
    addressTo: "",
    country: "",
    reason: "",
    responsible: "Natalia Panaskina",
    purpose: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }));
  };

  const submit = () => {
    // Basic validation
    if (!form.addressTo || !form.reason || !form.responsible) {
      alert("Please fill all required fields");
      return;
    }

    const requestPayload = {
      kind: "NOC Certificate",
      assignee: form.responsible,
      details: form,
      requestedBy: user.NAME,
      userId: user.ID,
    };
    
    // Step 1: Console mein saaf-suthra message dikhao
    console.log("--- New NOC Certificate Request ---");
    console.log("Request Payload:", requestPayload);

    // Step 2: Parent component ko data bhejo
    if (onSubmit) {
      onSubmit(requestPayload);
    }
    
    // Inform the user
    alert(`Request for ${requestPayload.kind} has been submitted.`);
  };

  return (
    <Card>
      <CardBody>
        <SimpleHeader title="No Objection Certificate (NOC)" />
        <div className="grid gap-4">
          <Field label="Address To:" required>
            <Input
              name="addressTo"
              placeholder="Enter the recipient address"
              value={form.addressTo}
              onChange={handleChange}
            />
          </Field>
          <Field label="Country:">
            <Input
              name="country"
              placeholder="Enter NOC relevant country"
              value={form.country}
              onChange={handleChange}
            />
          </Field>
          <Field label="NOC Reason:" required>
            <Select
              name="reason"
              value={form.reason}
              onChange={handleChange}
            >
              <option value="">Select Reason</option>
              <option>Bank Account</option>
              <option>Travel</option>
              <option>Visa</option>
              <option>Mortgage</option>
            </Select>
          </Field>
          <Field label="Responsible Person:" required>
            <Select
              name="responsible"
              value={form.responsible}
              onChange={handleChange}
            >
              {people
                .filter((p) => p.role.includes("HR"))
                .map((p) => (
                  <option key={p.id} value={p.name}>{p.name}</option>
                ))}
            </Select>
          </Field>
          <Field label="Purpose:">
            <Textarea
              name="purpose"
              placeholder="Enter the purpose of the certificate"
              value={form.purpose}
              onChange={handleChange}
            />
          </Field>
          <div className="flex justify-end">
            <Button onClick={submit}>
              <Send size={16} className="inline mr-1" />
              Request NOC
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}


export default NOCCertificate;