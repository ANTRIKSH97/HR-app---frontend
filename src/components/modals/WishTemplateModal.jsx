import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function WishTemplateModal({ person, type, onClose }) {
  const isBirthday = type === "birthday";
  const title = isBirthday
    ? `Happy Birthday, ${person.name}!`
    : `Happy Work Anniversary, ${person.name}!`;
  const message = isBirthday
    ? `Wishing you a fantastic birthday!`
    : `Congratulations on ${person.years} years with Springfield!`;
  const templateImage = isBirthday
    ? "https://placehold.co/600x200/00205B/FFFFFF?text=Happy+Birthday"
    : "https://placehold.co/600x200/E30613/FFFFFF?text=Work+Anniversary";
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border"
        style={{ borderColor: brand.border }}
      >
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: brand.border }}
        >
          <div className="font-semibold" style={{ color: brand.primary }}>
            {title}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg border"
            style={{ borderColor: brand.border }}
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <img
            src={templateImage}
            alt="Wish Template"
            className="w-full rounded-lg border"
            style={{ borderColor: brand.border }}
          />
          <p>{message}</p>
          <div
            className="flex justify-end gap-3 border-t pt-4"
            style={{ borderColor: brand.border }}
          >
            <Button
              v="outline"
              onClick={() => {
                alert(`Emailing ${person.email}`);
                onClose();
              }}
            >
              <Mail size={16} className="inline mr-1" /> Email
            </Button>
            <Button
              v="primary"
              onClick={() => {
                alert(`Sending WhatsApp to ${person.phone}`);
                onClose();
              }}
            >
              <MessageSquare size={16} className="inline mr-1" /> WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WishTemplateModal;