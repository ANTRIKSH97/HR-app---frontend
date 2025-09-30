  import React, { useState, useEffect, useMemo } from "react";
  import { Card, CardBody } from "../../components/ui/Card";
  import Select from "../../components/ui/Select";
  import Button from "../../components/ui/Button";
  import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
  import { GraduationCap, CalendarDays } from "lucide-react";
  import { brand } from "../../lib/config.jsx";

  // Yeh component ab sirf HR ke liye hai
  function HRTrainings({ people, catalog, currentUser }) {
    // Shuru mein, list ke pehle employee ko select kar lo ya current user ko
    const [selectedEmployee, setSelectedEmployee] = useState(people[0] || currentUser);
    
    const handleEmployeeSelect = (e) => {
    const employeeId = parseInt(e.target.value, 10);
    const employee = people.find((p) => p.id === employeeId);
    
    if (employee) {
      // Step 1: Console mein message dikhao
      console.log(`Employee Selected: ${employee.name} (ID: ${employee.id})`);
      // Step 2: State ko update karo
      setSelectedEmployee(employee);
    }
  };

    useEffect(() => {
      // Agar people ki list badalti hai, to pehle employee ko select kar lo
      if (people && people.length > 0) {
          setSelectedEmployee(people[0]);
      }
    }, [people]);

    const employeeTraining = useMemo(() => {
      if (!selectedEmployee || !selectedEmployee.training) {
        return [];
      }
      return selectedEmployee.training.map((t) => {
        const course = catalog.find((c) => c.id === t.id);
        return { ...course, progress: t.progress || 0 }; // Default progress to 0
      });
    }, [selectedEmployee, catalog]);

    return (
      <Card>
        <CardBody>
          <SimpleHeader title="Manage Employee Training Paths" />
          <div className="grid md:grid-cols-3 gap-6">
            {/* "Select Employee" wala dropdown HR ko hamesha dikhega */}
            <div className="md:col-span-1">
              <h3 className="font-semibold mb-3" style={{ color: brand.primary }}>
                Select Employee
              </h3>
              <Select
              value={selectedEmployee.id}
              onChange={handleEmployeeSelect}
            >
              {people.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.role})
                </option>
              ))}
            </Select>
            </div>

            {/* Selected employee ki training details */}
            <div className="md:col-span-2">
              <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
                <GraduationCap size={18} /> {selectedEmployee.name}'s Learning Path
              </h3>
              {employeeTraining.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No training courses assigned to this employee.
                </p>
              ) : (
                <ul className="space-y-3">
                  {employeeTraining.map((course) => (
                    <li key={course.id} className="p-3 rounded-xl border" style={{ borderColor: brand.border }}>
                      <div className="font-medium">{course.title}</div>
                      <div className="text-xs text-gray-500">{course.area} • {course.level}</div>
                      <div className="mt-2 h-2 rounded-full bg-gray-200">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${course.progress}%`,
                            background: brand.primary,
                          }}
                        />
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{course.progress}% Complete</div>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex gap-2">
                
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    );
  }

  export default HRTrainings;