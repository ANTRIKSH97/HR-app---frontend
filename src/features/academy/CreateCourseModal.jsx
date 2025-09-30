    import React, { useState } from 'react';
    import { Card, CardBody } from '../../components/ui/Card';
    import Button from '../../components/ui/Button';
    import Input from '../../components/ui/Input';
    import Textarea from '../../components/ui/Textarea';
    import Field from '../../components/ui/Field';
    import { brand } from '../../lib/config.jsx';
    import { Save, X, Plus, Trash2 } from 'lucide-react';
    

    function CreateCourseModal({ onSave, onClose }) {
      // Step 1: State ko update karein taaki woh lessons ki list (array) handle kar sake
      const [courseData, setCourseData] = useState({
        name: '',
        title: '',
        description: '',
        // Shuru mein ek khaali lesson add karein
        lessons: [{ title: '', videoUrl: '', description: '' }],
      });

      // Course ki main details ke liye handler
      const handleCourseChange = (e) => {
        const { name, value } = e.target;
        setCourseData(prev => ({ ...prev, [name]: value }));
      };

      // Step 2: Lessons ko update karne ke liye naya handler
      const handleLessonChange = (index, e) => {
        const { name, value } = e.target;
        const newLessons = [...courseData.lessons];
        newLessons[index][name] = value;
        setCourseData(prev => ({ ...prev, lessons: newLessons }));
      };

      // Step 3: Naya lesson add karne ke liye function
      const addLesson = () => {
        setCourseData(prev => ({
          ...prev,
          lessons: [...prev.lessons, { title: '', videoUrl: '', description: '' }],
        }));
      };
      
      // Step 4: Lesson ko remove karne ke liye function
      const removeLesson = (index) => {
        const newLessons = courseData.lessons.filter((_, i) => i !== index);
        setCourseData(prev => ({ ...prev, lessons: newLessons }));
      };

      const handleSave = () => {
        // Basic validation
        if (!courseData.name || !courseData.title) {
          alert('Please fill at least Course Name and Title.');
          return;
        }
        console.log("Saving Course with Lessons:", courseData);
        onSave(courseData);
      };
      return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-2 sm:px-4">
        <div
          className="bg-white/95 w-full max-w-4xl rounded-3xl shadow-2xl border border-gray-200 flex flex-col max-h-[92vh] overflow-hidden"
        >
          {/* Modal Header */}
          <div className="p-6 border-b bg-gradient-to-r from-indigo-900 via-indigo-900 to-indigo-900 text-white flex items-center justify-between">
            <h3 className="font-semibold text-xl"> Create New Course</h3>
            <Button v="danger" c="!bg-white/20 hover:!bg-white/30 !text-white rounded-full px-3 py-1.5" onClick={onClose}>
              ✖
            </Button>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-8 overflow-y-auto">
            {/* Course Details */}
            <div className="p-5 border rounded-2xl bg-gray-50 hover:shadow-md transition">
              <h4 className="font-semibold mb-4 text-gray-900 text-lg">Course Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Course Name">
                  <Input name="name" value={courseData.name} onChange={handleCourseChange} />
                </Field>
                <Field label="Title">
                  <Input name="title" value={courseData.title} onChange={handleCourseChange} />
                </Field>
              </div>
              <div className="mt-5">
                <Field label="Course Description">
                  <Textarea
                    name="description"
                    rows={3}
                    value={courseData.description}
                    onChange={handleCourseChange}
                  />
                </Field>
              </div>
            </div>

            {/* Lessons */}
            <div>
              <div className="space-y-5">
              <h4 className="font-semibold mb-4 text-gray-900 text-lg ml-4" > Lessons</h4>
                {courseData.lessons.map((lesson, index) => (
                  <div
                    key={index}
                    className="p-5 border rounded-2xl bg-white shadow-sm hover:shadow-md transition relative"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <p className="font-semibold text-indigo-600"> Lesson {index + 1}</p>
                      {courseData.lessons.length > 1 && (
                        <Button
                          v="danger"
                          onClick={() => removeLesson(index)}
                          c="!p-2 !h-auto rounded-full"
                        >
                          <Trash2 size={16} />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-4">
                      <Field label="Lesson Title">
                        <Input
                          name="title"
                          value={lesson.title}
                          onChange={(e) => handleLessonChange(index, e)}
                        />
                      </Field>
                      <Field label="Video URL">
                        <Input
                          name="videoUrl"
                          placeholder="https://youtube.com/embed/..."
                          value={lesson.videoUrl}
                          onChange={(e) => handleLessonChange(index, e)}
                        />
                      </Field>
                      <Field label="Lesson Description">
                        <Textarea
                          name="description"
                          rows={2}
                          value={lesson.description}
                          onChange={(e) => handleLessonChange(index, e)}
                        />
                      </Field>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Lesson Button */}
            <div className="pt-4">
              <Button
                v="outline"
                onClick={addLesson}
                c="w-full rounded-xl border-indigo-400 text-indigo-600 hover:bg-indigo-50 transition"
              >
                <Plus size={16} className="inline mr-2" />
                Add Another Lesson
              </Button>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-gray-50 flex justify-end gap-3">
            <Button v="outline" onClick={onClose} c="rounded-lg">Cancel</Button>
            <Button onClick={handleSave} c="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-6">
              Save Course
            </Button>
          </div>
        </div>
      </div>
    );
    }
    export default CreateCourseModal;