import React, { useState, useEffect, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { MapPin, CalendarCheck, Moon } from "lucide-react";

function ContentModal({ content, onClose }) {
  if (!content) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        <div
          className="p-4 border-b flex items-center justify-between"
          style={{ borderColor: brand.border }}
        >
          <h3
            className="font-semibold text-lg"
            style={{ color: brand.primary }}
          >
            {content.title}
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg border"
            style={{ borderColor: brand.border }}
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">
          {content.type === "video" && (
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={content.url}
                title={content.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
          )}
          {(content.type === "course" || content.type === "document") && (
            <div>
              {content.image && (
                <img
                  src={`${content.image}&fit=crop&w=800&h=400`}
                  alt={content.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              <p className="text-gray-600">
                {content.description || content.content}
              </p>
            </div>
          )}
        </div>
        <div
          className="p-4 border-t flex justify-end"
          style={{ borderColor: brand.border }}
        >
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}

export default ContentModal;