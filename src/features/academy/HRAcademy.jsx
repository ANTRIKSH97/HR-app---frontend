import React, { useState } from "react";
import { Card, CardBody } from "../../components/ui/Card"; 
import Button from "../../components/ui/Button";
import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
import { brand } from "../../lib/config.jsx";
import { catalog } from '../../lib/data';
import { BookOpen, Plus } from 'lucide-react';
import CourseDetailView from "./CourseDetailView";
// Naya modal component import karein
import CreateCourseModal from "./CreateCourseModal";

 function HRAcademy() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  // Naya state modal ko dikhane/chhupane ke liye
  const [isCreating, setIsCreating] = useState(false);

  // Jab course detail view mein ho
  if (selectedCourse) {
    return (
      <CourseDetailView 
        course={selectedCourse} 
        onBack={() => setSelectedCourse(null)} 
      />
    );
  }
  
  // Default view (course list)
  return (
    <>
      <Card>
        <CardBody>
          {/* Header Section */}
          <div className="flex items-center justify-between gap-4 pb-1 mb-2 border-b">
            <div className="flex items-center gap-4">
              <SimpleHeader title="Academy" />
              <div className="flex gap-2">
                <button
                  className={`px-3 py-2 rounded-xl text-sm border font-semibold`}
                  style={{
                    borderColor: brand.border,
                    backgroundColor: brand.primaryLight,
                    color: brand.primary,
                  }}
                >
                  Courses
                </button>
              </div>
            </div>
            {/* Mobile: Only + icon */}
    <Button onClick={() => setIsCreating(true)} className="sm:hidden p-2 rounded-full">
      <Plus size={20} />
    </Button>

    {/* Desktop/Tablet: Text + icon */}
    <Button onClick={() => setIsCreating(true)} className="hidden sm:inline-flex px-3 py-2 rounded-xl text-sm border font-semibold">
      <Plus size={16} className="inline mr-2" />
      Create Course
    </Button>
            
          </div>  

          {/* Content Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {catalog.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border bg-white p-4 flex flex-col"
                style={{ borderColor: brand.border }}
              >
                <img
                  src={`${c.image}&fit=crop&w=400&h=200`}
                  alt={c.title}
                  className="h-28 w-full object-cover rounded-lg mb-3"
                />
                <div className="font-semibold">{c.title}</div>
                <div className="text-xs text-gray-500">
                  {c.area} • {c.level} • {c.hours}h
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Lessons: {c.lessons}
                </div>
                <div className="mt-auto pt-3 flex gap-2">
                  <Button
                    v="primary"
                    onClick={() => setSelectedCourse(c)}
                  >
                    <BookOpen size={14} className="inline mr-1" />
                    View
                  </Button>
                  <Button v="outline">
                    <Plus size={14} className="inline mr-1" />
                    Assign
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Modal ko yahan render karein, woh tabhi dikhega jab isCreating true hoga */}
      {isCreating && (
        <CreateCourseModal 
          onSave={(newCourseData) => {
            console.log("Saving new course:", newCourseData);
            // Yahan API call karke data save hoga
            alert(`Course "${newCourseData.name}" saved!`);
            setIsCreating(false); // Modal band karo
          }}
          onClose={() => setIsCreating(false)} // Modal band karo
        />
      )}
    </>
  );
}

export default HRAcademy;