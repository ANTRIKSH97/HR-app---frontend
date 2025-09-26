import React, { useState, useRef } from 'react';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import Field from '../../components/ui/Field';
import { brand } from '../../lib/config.jsx';
import { X, UploadCloud, File } from 'lucide-react';

export default function UploadDocumentModal({ onUpload, onClose }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [category, setCategory] = useState('policies');
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUploadClick = () => {
    if (!selectedFile) {
      alert("Please select a file first.");
      return;
    }
    if (!category) {
      alert("Please select a category.");
      return;
    }
    onUpload({ file: selectedFile, category });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border flex flex-col"
        style={{ borderColor: brand.border }}
      >
        {/* Modal Header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-semibold text-lg" style={{ color: brand.primary }}>
            Upload New Document
          </h3>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          <Field label="Document Category">
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="policies">Policy</option>
              <option value="templates">Template</option>
              <option value="certs">Certificate</option>
            </Select>
          </Field>
          
          <Field label="Select File">
            <div 
              className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:bg-gray-50"
              style={{ borderColor: brand.border }}
              onClick={() => fileInputRef.current.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
              />
              {selectedFile ? (
                <div className="flex flex-col items-center text-gray-700">
                    <File size={32} className="mb-2 text-green-500" />
                    <span className="font-medium">{selectedFile.name}</span>
                    <span className="text-xs text-gray-500">{(selectedFile.size / 1024).toFixed(2)} KB</span>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-500">
                    <UploadCloud size={32} className="mb-2" />
                    <span className="font-medium">Click to browse</span>
                    <span className="text-xs">PDF, DOCX, PNG, or JPG</span>
                </div>
              )}
            </div>
          </Field>
        </div>

        {/* Modal Footer */}
        <div
          className="p-4 border-t flex justify-end gap-3 bg-gray-50 rounded-b-2xl"
          style={{ borderColor: brand.border }}
        >
          <Button v="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleUploadClick} disabled={!selectedFile}>
            Upload Document
          </Button>
        </div>
      </div>
    </div>
  );
}

