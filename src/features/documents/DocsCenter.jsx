  import React, { useState, useEffect, useMemo } from "react";
  import { Card, CardBody } from "../../components/ui/Card";
  import Select from "../../components/ui/Select";
  import Badge from "../../components/ui/Badge";
  import Button from "../../components/ui/Button";
  import { MapPin, CalendarCheck, Moon } from "lucide-react";
  import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
  import { Upload } from 'lucide-react';
  import { brand } from '../../lib/config.jsx';
  import UploadDocumentModal from "./UploadDocumentModal.jsx";


  function DocsCenter({ onContentSelect }) {
    const [tab, setTab] = useState("policies");
    const docData = {
      policies: [
        {
          id: "DOC-P1",
          title: "Code of Conduct",
          content:
            "This document outlines the expected standards of behavior for all Springfield Properties employees...",
        },
        {
          id: "DOC-P2",
          title: "Commission Payout Policy",
          content:
            "Commissions are calculated based on the signed Form F and are paid out on the 15th of the following month...",
        },
        {
          id: "DOC-P3",
          title: "RERA Compliance Guidelines",
          content:
            "All agents must adhere strictly to RERA advertising guidelines, including the use of BRN numbers in all marketing materials...",
        },
        {
          id: "DOC-P4",
          title: "Leave Policy",
          content:
            "Annual leave must be requested at least 30 days in advance through the HR portal...",
        },
      ],
      templates: [
        {
          id: "DOC-T1",
          title: "MOU (Form F)",
          content:
            "This is a template for the RERA-compliant Memorandum of Understanding (Form F) to be used for all property sales transactions...",
        },
        {
          id: "DOC-T2",
          title: "Tenancy Contract (Ejari)",
          content:
            "Standard bilingual tenancy contract template for Ejari registration in Dubai...",
        },
        {
          id: "DOC-T3",
          title: "Offer Letter",
          content: "Official company offer letter template for new hires...",
        },
      ],
      certs: [
        {
          id: "DOC-C1",
          title: "Company Trade License",
          content:
            "A copy of the Springfield Properties trade license issued by the Dubai Department of Economic Development...",
        },
        {
          id: "DOC-C2",
          title: "RERA Brokerage Registration",
          content:
            "Official RERA registration certificate for Springfield Properties...",
        },
      ],
    };

    return (
      <div className="space-y-6">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <SimpleHeader title="Documents Center" />
              <div className="flex gap-2">
                <Button v="outline">
                  <Upload size={14} className="inline mr-1" />
                  Upload
                </Button>
              </div>
            </div>
            <div
              className="mt-4 flex gap-2 overflow-x-auto border-b"
              style={{ borderColor: brand.border }}
            >
              {["policies", "templates", "certs"].map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`px-3 pb-2 text-sm border-b-2 ${
                    tab === k
                      ? "font-semibold border-red-500 text-red-500"
                      : "border-transparent text-gray-500"
                  }`}
                >
                  {k[0].toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {docData[tab].map((doc, i) => (
                <li
                  key={i}
                  className="p-3 rounded-xl border flex items-center justify-between"
                  style={{ borderColor: brand.border }}
                >
                  <span className="font-medium text-sm">{doc.title}</span>
                  <div className="flex gap-2">
                    <Button
                      v="outline"
                      c="py-1 px-2 text-xs"
                      onClick={() =>
                        onContentSelect({ type: "document", ...doc })
                      }
                    >
                      View
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
    );
  }

  export default DocsCenter;