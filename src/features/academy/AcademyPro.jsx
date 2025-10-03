import React, { useState, useMemo } from "react";
import { Card, CardBody } from "../../components/ui/Card";     
import Button from "../../components/ui/Button";
import { PlayCircle, BookOpen, Video, Download, Plus } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts';
import { brand } from "../../lib/config";
import { catalog, videos} from '../../lib/data';
import CourseDetailView from "./CourseDetailView";
import SimpleHeader from "../../components/shared/SimpleHeader";
import { getAllCourses, createCourse } from "../../lib/api";
import CreateCourseModal from "./CreateCourseModal";

function AcademyPro({ onContentSelect }) {
  const [subTab, setSubTab] = useState("courses");
  const [selectedCourse, setSelectedCourse] = useState(null);

  if (selectedCourse) {
    return (
      <CourseDetailView 
        course={selectedCourse} 
        // "Back" button par click karne par state ko wapis 'null' kar do
        onBack={() => setSelectedCourse(null)} 
      />
    );
  }
  
  // Is code mein koi badlav nahi hai, yeh jaisa tha waisa hi hai 
  return (
    <div className="space-y-6">
      <Card>
        <CardBody>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <SimpleHeader title="Academy" />
            <div className="flex gap-2 overflow-x-auto">
              {["courses"].map((k) => (
                <button
                  key={k}
                  onClick={() => setSubTab(k)}
                  className={`px-3 py-2 rounded-xl text-sm border ${
                    subTab === k ? "font-semibold" : ""
                  }`}
                  style={{
                    borderColor: brand.border,
                    backgroundColor:
                      subTab === k ? brand.primaryLight : brand.surface,
                    color: subTab === k ? brand.primary : brand.text,
                  }}
                >
                  {k[0].toUpperCase() + k.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>

     {subTab === "courses" && (
  <Card>
    <CardBody className="!p-0"> {/* <-- padding remove */}
      <div className="-mx-0">   {/* <-- negative margin remove karega */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-y-0 gap-x-0">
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
                {/* <Button v="outline">
                  <Plus size={14} className="inline mr-1" />
                  Assign
                </Button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CardBody>
  </Card>
)}

        
      {subTab === "videos" && (
        <Card>
          <CardBody>
            <div className="grid md:grid-cols-3 gap-4">
              {videos.map((v) => (
                <div
                  key={v.id}
                  className="rounded-xl border p-4"
                  style={{ borderColor: brand.border }}
                >
                  <div className="h-32 rounded-lg bg-gray-200 mb-3 flex items-center justify-center">
                    <PlayCircle size={40} className="text-gray-400" />
                  </div>
                  <div className="font-medium">{v.title}</div>
                  <div className="text-xs text-gray-500 mb-2">  
                    {v.duration} • {v.area}
                  </div>
                  <Button
                    v="primary"
                    onClick={() => onContentSelect({ type: "video", ...v })}
                  >
                    <Video size={14} className="inline mr-1" />
                    Play
                  </Button>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}
      {subTab === "path" && (
        <Card>
          <CardBody>
            <h3 className="font-semibold mb-3">My Learning Path</h3>
            <ul className="grid md:grid-cols-2 gap-3 text-sm">
              {catalog.slice(0, 4).map((c) => (
                <li
                  key={c.id}
                  className="p-3 rounded-xl border flex items-center justify-between"
                  style={{ borderColor: brand.border }}
                >
                  <div>
                    <div className="font-medium">{c.title}</div>
                    <div className="text-xs text-gray-500">
                      {c.area} • {c.level}
                    </div>
                  </div>
                  <div className="w-32 h-2 rounded-full bg-gray-200">
                    <div
                      className="h-full"
                      style={{
                        width: `${50 + Math.floor(Math.random() * 40)}%`,
                        background: brand.primary,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      )}
      {subTab === "certs" && (
        <Card>
          <CardBody>
            <h3 className="font-semibold mb-3">My Certificates</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {certs.map((c) => (
                <div
                  key={c.id}
                  className="p-4 border rounded-xl"
                  style={{ borderColor: brand.border }}
                >
                  <div className="font-medium">{c.title}</div>
                  <div className="text-xs text-gray-500">
                    Issued: {c.issueDate} | Expires: {c.expiry}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <Button v="outline">
                      <Download size={14} className="inline mr-1" />
                      PDF
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}
      {subTab === "reports" && (
        <Card>
          <CardBody>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-64">
                <div className="text-sm font-medium mb-2">
                  Completion by Department
                </div>
                <ResponsiveContainer>
                  <BarChart
                    data={[
                      { name: "Sales", v: 78 },
                      { name: "Leasing", v: 65 },
                      { name: "Admin", v: 88 },
                      { name: "IT", v: 92 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                      dataKey="v"
                      fill={brand.primary}
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="h-64">
                <div className="text-sm font-medium mb-2">
                  Compliance Training Due (30 days)
                </div>
                <ResponsiveContainer>
                  <LineChart
                    data={[
                      { d: "Week 1", due: 12 },
                      { d: "Week 2", due: 9 },
                      { d: "Week 3", due: 7 },
                      { d: "Week 4", due: 4 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="d" />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="due"
                      stroke={brand.accentRed}
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}

export default AcademyPro;