  import React, { useState } from 'react';
  import { Card, CardBody } from '../../components/ui/Card';
  import Button from '../../components/ui/Button';
  import { brand } from '../../lib/config.jsx';
  import { ArrowLeft } from 'lucide-react';

  function CourseDetailView({ course, onBack }) {
    // default me pehla lesson select ho
    const [activeLesson, setActiveLesson] = useState(course.lessonsData?.[0]);
     return (
    <div className="flex flex-col sm:flex-row w-full h-full m-0 p-0 overflow-hidden">
      
      {/* Sidebar */}
      <div
        className="w-full sm:w-64 bg-white border-b sm:border-b-0 sm:border-r p-4 overflow-y-auto flex-shrink-0"
        style={{ borderColor: brand.border }}
      >
        <h3 className="font-semibold mb-3">Lessons</h3>
        <ul className="space-y-2">
          {course.lessonsData?.map((lesson, idx) => (
            <li key={lesson.id}>
              <button
                onClick={() => setActiveLesson(lesson)}
                className={`w-full text-left px-3 py-2 rounded border ${
                  activeLesson?.id === lesson.id
                    ? "bg-green-100 border-green-500 font-medium"
                    : "hover:bg-gray-100"
                }`}
              >
                 {idx + 1}: {lesson.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white m-0 p-6 min-w-0 overflow-y-auto">
        <Button v="outline" onClick={onBack} c="mb-4">
          <ArrowLeft size={16} className="inline mr-2" />
          Back to All Courses
        </Button>

        <h2 className="text-2xl font-bold mb-2" style={{ color: brand.primary }}>{course.title}</h2>

        <div className="text-sm text-gray-500 mb-4">
          {course.area} • {course.level} • {course.hours} hours • {course.lessons} lessons
        </div>

        {activeLesson ? (
          <div>
            <div className="aspect-video bg-gray-200 rounded-lg mb-4 overflow-hidden">
              <iframe src={activeLesson.videoUrl} title={activeLesson.title} className="w-full h-full" allowFullScreen></iframe>
            </div>
            <h3 className="text-xl font-semibold mb-2">{activeLesson.title}</h3>
            <p className="text-gray-700">{activeLesson.description}</p>
          </div>
        ) : (
          <p className="text-gray-500">Select a lesson to start learning</p>
        )}
      </div>
    </div>
  );
}

export default CourseDetailView;