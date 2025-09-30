// import React, { useState, useEffect, useMemo } from "react";
// import { Card, CardBody } from "../../components/ui/Card";
// import Select from "../../components/ui/Select";
// import Button from "../../components/ui/Button";
// import SimpleHeader from "../../components/shared/SimpleHeader.jsx";
// import { GraduationCap, CalendarDays } from "lucide-react";
// import { brand } from "../../lib/config.jsx";

// function TrainingPaths({ people, catalog, role, currentUser }) {
//   const [selectedEmployee, setSelectedEmployee] = useState(currentUser);
//   useEffect(() => {
//     setSelectedEmployee(currentUser);
//   }, [currentUser]);

//   const employeeTraining = useMemo(() => {
//     return selectedEmployee.training.map((t) => {
//       const course = catalog.find((c) => c.id === t.id);
//       return { ...course, progress: t.progress };
//     });
//   }, [selectedEmployee, catalog]);

//   return (
//     <Card>
//       <CardBody>
//         <SimpleHeader
//           title={
//             role === "agent" ? "My Training Path" : "Employee Training Paths"
//           }
//         />
//         <div
//           className={role === "hr_manager" ? "grid md:grid-cols-3 gap-6" : ""}
//         >
//           {role === "hr_manager" && (
//             <div className="md:col-span-1">
//               <h3
//                 className="font-semibold mb-3"
//                 style={{ color: brand.primary }}
//               >
//                 Select Employee
//               </h3>
//               <Select
//                 value={selectedEmployee.id}
//                 onChange={(e) =>
//                   setSelectedEmployee(
//                     people.find((p) => p.id === parseInt(e.target.value))
//                   )
//                 }
//               >
//                 {people.map((p) => (
//                   <option key={p.id} value={p.id}>
//                     {p.name} ({p.role})
//                   </option>
//                 ))}
//               </Select>
//             </div>
//           )}
//           <div className={role === "hr_manager" ? "md:col-span-2" : ""}>
//             <h3
//               className="font-semibold mb-3 flex items-center gap-2"
//               style={{ color: brand.primary }}
//             >
//               <GraduationCap size={18} /> {selectedEmployee.name}'s Learning
//               Path
//             </h3>
//             {employeeTraining.length === 0 ? (
//               <p className="text-sm text-gray-500">
//                 No training courses assigned.
//               </p>
//             ) : (
//               <ul className="space-y-3">
//                 {employeeTraining.map((course) => (
//                   <li
//                     key={course.id}
//                     className="p-3 rounded-xl border"
//                     style={{ borderColor: brand.border }}
//                   >
//                     <div className="font-medium">{course.title}</div>
//                     <div className="text-xs text-gray-500">
//                       {course.area} • {course.level}
//                     </div>
//                     <div className="mt-2 h-2 rounded-full bg-gray-200">
//                       <div
//                         className="h-full rounded-full"
//                         style={{
//                           width: `${course.progress}%`,
//                           background: brand.primary,
//                         }}
//                       />
//                     </div>
//                     <div className="text-xs text-gray-400 mt-1">
//                       {course.progress}% Complete
//                     </div>
//                   </li>
//                 ))}
//               </ul>
//             )}
//             <div className="mt-4">
//               {/* <Button v="primary">
//                 <CalendarDays size={16} className="inline mr-1" /> Sync with
//                 Bitrix24 Calendar
//               </Button> */}
//             </div>
//           </div>
//         </div>
//       </CardBody>
//     </Card>
//   );
// }

// export default TrainingPaths;