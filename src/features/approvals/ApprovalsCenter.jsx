import React from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { brand, approvalPaths } from "../../lib/config.jsx";
import { people } from "../../lib/data.js";

// Helper function to determine the next status in an approval chain
const nextStatus = (current, path) => {
  if (!current) return `${path[0]} Pending`;
  const idx = path.findIndex((p) => current.startsWith(p));
  if (idx === -1) return `${path[0]} Pending`;
  if (current.endsWith("Approved") && idx < path.length - 1)
    return `${path[idx + 1]} Pending`;
  if (current.endsWith("Pending")) return `${path[idx]} Approved`;
  return "Final Approved";
};

function ApprovalsCenter({ requests, setRequests }) {
  // Filter only the requests that have a "Pending" status
  const pending = requests.filter((r) => /Pending/.test(r.status));

  // Function to handle approve/reject actions
  const act = (id, action) => {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;

        // Find the user who made the request
        const user = people.find((p) => p.id === r.userId);
        if (!user) return r; // Safety check

        // Determine the correct approval path based on request type and user department
        let pathKey = `leave_${user.department}`;
        if (!approvalPaths[pathKey]) pathKey = "leave_default";

        const kindMap = {
          "NOC Certificate": "noc",
          "Salary Certificate": "salary",
          "Onboarding": "onboarding",
          "Offboarding": "offboarding",
          "Leave Application": pathKey,
        };
        const kind = Object.keys(kindMap).find((k) => r.type.startsWith(k));
        const path = approvalPaths[kindMap[kind]];

        // --- CONSOLE LOGIC ---
        const logPayload = {
            requestId: id,
            action: action,
            requestType: r.type,
            requestedBy: user.name,
        };
        console.log(`--- Approval Action ---`);
        console.log(logPayload);
        // ---------------------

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
          <div className="text-sm text-gray-500 text-center py-8">
            No items are currently awaiting your approval. Great job!
          </div>
        ) : (
          <ul className="space-y-3">
            {pending.map((p) => {
              const requestor = people.find((u) => u.id === p.userId);
              return (
                <li
                  key={p.id}
                  className="p-3 rounded-xl border"
                  style={{ borderColor: brand.border }}
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <div className="font-medium">
                        {p.type} for {requestor ? requestor.name : 'Unknown User'}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        ID: {p.id} • Assigned to: {p.assignee} • Date: {p.date}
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
              );
            })}
          </ul>
        )}
      </CardBody>
    </Card>
  );
}

export default ApprovalsCenter;