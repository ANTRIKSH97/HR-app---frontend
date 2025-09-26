import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function ApprovalsCenter({ requests, setRequests }) {
  const pending = requests.filter((r) => /Pending/.test(r.status));
  const act = (id, action) => {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const user = people.find((p) => p.id === r.userId);
        let pathKey = `leave_${user.department}`;
        if (!approvalPaths[pathKey]) pathKey = "leave_default";

        const kindMap = {
          "NOC Certificate": "noc",
          "Salary Certificate": "salary",
          Onboarding: "onboarding",
          Offboarding: "offboarding",
          "Leave Application": pathKey,
        };
        const kind = Object.keys(kindMap).find((k) => r.type.startsWith(k));
        const path = approvalPaths[kindMap[kind]];

        if (action === "approve") {
          const next = nextStatus(r.status, path);
          alert(`Request ${id} approved. Next status: ${next}`);
          if (next === "Final Approved")
            return {
              ...r,
              status: next,
              downloadable: true,
              remarks: "Final approval complete",
            };
          return {
            ...r,
            status: next,
            remarks: `Approved, pending ${next.split(" ")[0]}`,
          };
        }
        alert(`Request ${id} rejected.`);
        return { ...r, status: "Rejected", remarks: "Rejected by approver" };
      })
    );
  };
  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Approvals Center" />
        {pending.length === 0 ? (
          <div className="text-sm text-gray-500">
            No items awaiting your approval.
          </div>
        ) : (
          <ul className="space-y-3">
            {pending.map((p) => (
              <li
                key={p.id}
                className="p-3 rounded-xl border"
                style={{ borderColor: brand.border }}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <div className="font-medium">
                      {p.type} for {people.find((u) => u.id === p.userId)?.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      ID: {p.id} • Assigned to: {p.assignee} • {p.date}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge tone="warn">{p.status}</Badge>
                    <Button v="subtle" onClick={() => act(p.id, "approve")}>
                      <CheckCircle2 size={14} className="inline mr-1" />
                      Approve
                    </Button>
                    <Button v="danger" onClick={() => act(p.id, "reject")}>
                      <CircleAlert size={14} className="inline mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}

export default ApprovalsCenter;