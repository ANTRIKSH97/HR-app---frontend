import React, { useState } from 'react';
import Button from '../../components/ui/Button';
import { brand } from '../../lib/config.jsx';
import { ArrowLeft, VideoOff } from 'lucide-react'; // NEW: Imported an icon for the placeholder

function CourseDetailView({ course, onBack }) {
  const [activeLesson, setActiveLesson] = useState(course.lessons?.[0]);

  if (!course) {
    return <p>Loading course details...</p>;
  }

  // NEW: A simple check to see if the URL starts with http:// or https://
  const isValidUrl = activeLesson?.video_url && /^https?:\/\//.test(activeLesson.video_url);

  return (
    <div className="flex flex-col sm:flex-row w-full h-full m-0 p-0 overflow-hidden bg-gray-50">
      
      {/* Sidebar with Lesson List */}
      <div
        className="w-full sm:w-80 bg-white border-b sm:border-b-0 sm:border-r p-4 overflow-y-auto flex-shrink-0"
        style={{ borderColor: brand.border }}
      >
        <div className="pb-3 mb-3 border-b">
          <Button v="outline" onClick={onBack} c="w-full mb-3">
            <ArrowLeft size={16} className="inline mr-2" />
            Back to Courses
          </Button>
          <h2 className="text-xl font-bold text-gray-800">{course.title}</h2>
        </div>
        
        <h3 className="font-semibold mb-3 text-gray-600">Lessons</h3>
        <ul className="space-y-2">
          {course.lessons?.map((lesson, idx) => (
            <li key={lesson.id}>
              <button
                onClick={() => setActiveLesson(lesson)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeLesson?.id === lesson.id
                    ? "bg-indigo-600 text-white font-semibold"
                    : "bg-gray-100 hover:bg-indigo-100 text-gray-700"
                }`}
              >
                {idx + 1}. {lesson.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white m-0 p-6 min-w-0 overflow-y-auto">
        {activeLesson ? (
          <div>
            {/* UPDATED: Conditionally render iframe or a placeholder */}
            <div className="aspect-video rounded-lg mb-4 overflow-hidden shadow-lg">
              {isValidUrl ? (
                <iframe 
                  src={activeLesson.video_url} 
                  title={activeLesson.title} 
                  className="w-full h-full" 
                  allow="fullscreen"
                ></iframe>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gray-200 text-gray-500">
                  <VideoOff size={48} className="mb-2" />
                  <p className="font-semibold">Video Not Available</p>
                  <p className="text-sm">The URL might be missing or invalid.</p>
                </div>
              )}
            </div>
            <h3 className="text-2xl font-semibold mb-2 text-gray-800">{activeLesson.title}</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{activeLesson.content}</p>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
             <p className="text-gray-500 text-lg">Select a lesson from the left to start learning.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CourseDetailView;