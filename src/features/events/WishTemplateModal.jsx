import React from 'react';
import { Card, CardBody } from '../ui/Card';
import Button from '../ui/Button';
import { brand } from '../../lib/config.jsx';
import { X, Mail, MessageSquare } from 'lucide-react';

// Note: Removed 'DefaultLegendContent' as it was unused.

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

  // --- YEH NAYE FUNCTIONS HAIN ---
  const handleEmailSend = () => {
    const logPayload = {
      action: "Send Wish Email",
      recipientName: person.name,
      recipientEmail: person.email,
      occasion: type,
      message: message,
    };
    console.log("--- Sending Wish via Email ---");
    console.log(logPayload);
    alert(`Emailing ${person.name}`);
    onClose();
  };

  const handleWhatsAppSend = () => {
    const logPayload = {
      action: "Send Wish WhatsApp",
      recipientName: person.name,
      recipientPhone: person.phone,
      occasion: type,
      message: message,
    };
    console.log("--- Sending Wish via WhatsApp ---");
    console.log(logPayload);
    alert(`Sending WhatsApp to ${person.name}`);
    onClose();
  };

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
            {/* Ab yeh naye function ko call karega */}
            <Button v="outline" onClick={handleEmailSend}>
              <Mail size={16} className="inline mr-1" /> Email
            </Button>
            {/* Ab yeh naye function ko call karega */}
            <Button v="primary" onClick={handleWhatsAppSend}>
              <MessageSquare size={16} className="inline mr-1" /> WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WishTemplateModal;