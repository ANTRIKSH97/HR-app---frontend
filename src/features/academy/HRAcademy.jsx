import React, { useState, useEffect } from "react";
import { Card, CardBody } from "../../components/ui/Card"; 
import Button from "../../components/ui/Button";
import SimpleHeader from "../../components/shared/SimpleHeader";
import { Plus, BookOpen } from "lucide-react";
import CreateCourseModal from "./CreateCourseModal";
import { getAllCourses, createCourse } from "../../lib/api";
import { brand } from "../../lib/config";
import { catalog } from "../../lib/data";
import CourseDetailView from "./CourseDetailView";

function HRAcademy() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // ✅ Fetch courses on mount
  useEffect(() => {
    getAllCourses()
      .then((data) => {
        console.log("data", data);
        setCourses(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch courses:", err);
        setLoading(false);
      });
  }, []);

  // ✅ UPDATED: Create new course function
  const handleSaveCourse = (formData) => {
    // Step 1: Transform frontend data to match backend API schema
    const apiPayload = {
      title: formData.title,
      description: formData.description,
      // You can add these fields to your form later if needed
      category: formData.category || 'General', 
      created_by_bitrix_id: formData.created_by_bitrix_id || 1, // Example ID
      lessons: formData.lessons.map(lesson => ({
        title: lesson.title,
        video_url: lesson.videoUrl, // Rename videoUrl to video_url
        content: lesson.description // Rename description to content
      }))
    };
    
    console.log("Sending to API:", apiPayload);

    // Step 2: Call the API with the correctly formatted data
    createCourse(apiPayload)
      .then((savedCourse) => {
        // Add the new course returned from the API to our state
        setCourses((prev) => [...prev, savedCourse]);
        setIsCreating(false); // Close the modal
      })
      .catch((err) => {
        console.error("Course create failed:", err);
        alert("Failed to create the course. Please check the console for errors.");
      });
  };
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
                  className="px-3 py-2 rounded-xl text-sm border font-semibold"
                  style={{
                    borderColor: "#ddd",
                    backgroundColor: "#f0f0f0",
                    color: "#333",
                  }}
                >
                  Courses
                </button>
              </div>
            </div>

            {/* Mobile: Only + icon */}
            <Button
              onClick={() => setIsCreating(true)}
              className="sm:hidden p-2 rounded-full"
            >
              <Plus size={20} />
            </Button>

            {/* Desktop/Tablet: Text + icon */}
            <Button
              onClick={() => setIsCreating(true)}
              className="hidden sm:inline-flex px-3 py-2 rounded-xl text-sm border font-semibold"
            >
              <Plus size={16} className="inline mr-2" />
              Create Course
            </Button>
          </div>

          {/* Content Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border bg-white p-4 flex flex-col"
                style={{ borderColor: "#ddd" }}
              >
                {/* Optional placeholder image */}
                <div className="h-28 w-full bg-gray-200 rounded-lg mb-3 flex items-center justify-center text-gray-500">
                  Image
                </div>

                <div className="font-semibold">{c.title}</div>

                <div className="text-xs text-gray-500">
                  <strong>ID:</strong> {c.id}
                </div>
                <div className="text-xs text-gray-500">
                  <strong>Bitrix ID:</strong> {c.bitrixId ?? "N/A"}
                </div>
                <div className="text-xs text-gray-500">
                  <strong>Category:</strong> {c.category ?? "N/A"}
                </div>
                <div className="text-xs text-gray-500">
                  <strong>Description:</strong> {c.description ?? "No description"}
                </div>
                <div className="text-xs text-gray-500">
                  <strong>Created By Bitrix ID:</strong> {c.created_by_bitrix_id}
                </div>
                <div className="text-xs text-gray-500">
                  <strong>Created At:</strong> {new Date(c.createdAt).toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">
                  <strong>Updated At:</strong> {new Date(c.updatedAt).toLocaleString()}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  <strong>Lessons:</strong> {c.lessons?.length || 0}
                </div>

                {/* View button */}
                <div className="mt-auto pt-3 flex gap-2">
                  <Button v="primary" onClick={() => setSelectedCourse(c)}>
                    <BookOpen size={14} className="inline mr-1" />
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Create Course Modal */}
      {isCreating && (
        <CreateCourseModal
          onSave={handleSaveCourse}
          onClose={() => setIsCreating(false)}
        />
      )}
    </>
  );
}

export default HRAcademy;


