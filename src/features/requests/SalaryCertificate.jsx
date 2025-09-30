import React, { useState } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Field from "../../components/ui/Field";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { Send } from "lucide-react";
import { people } from "../../lib/data"; // Assuming 'people' data is needed for the dropdown

// Note: The 'onSubmit' prop comes from the parent component (Main.jsx)
function SalaryCertificate({ onSubmit, user }) {
  const [form, setForm] = useState({
    addressTo: "",
    responsible: "Natalia Panaskina", // Default value
    purpose: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prevForm => ({ ...prevForm, [name]: value }));
  };

  const submit = () => {
    // Basic validation
    if (!form.addressTo || !form.responsible) {
      alert("Please fill all required fields");
      return;
    }

    const requestPayload = {
      kind: "Salary Certificate",
      assignee: form.responsible,
      details: form,
      requestedBy: user.NAME, // Add user info
      userId: user.ID,
    };

    // --- YEH NAYA BADLAV HAI ---
    // Step 1: Console mein saaf-suthra message dikhao
    console.log("--- New Salary Certificate Request ---");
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
        <SimpleHeader title="Salary Certificate" />
        <div className="grid gap-4">
          <Field label="Address To:" required>
            <Input
              name="addressTo"
              placeholder="Enter the recipient address"
              value={form.addressTo}
              onChange={handleChange}
            />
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
              Request Certificate
            </Button>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default SalaryCertificate