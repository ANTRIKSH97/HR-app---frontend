export const people = [
  {
    id: 8,
    name: "Elena Petrova",
    firstName: "Elena",
    lastName: "Petrova",
    secondName: "",
    role: "Sales Executive",
    designation: "Sales Executive",
    email: "elena@example.com",
    phone: "+971 50 111 2223",
    dob: "1990-09-28",
    hireDate: "2022-03-15",
    photo: "https://i.pravatar.cc/150?img=44",
    department: "Agents",
    manager: "Madhu Kumar",
    compensationNotes: "Standard commission structure.",
    training: [
      { id: "C-1", progress: 80 },
      { id: "C-4", progress: 40 },
    ],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "09:00",
        checkOut: "17:30",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: false,
    notificationLang: "English",
    nationality: "Russian",
    passport: "P123456",
    labourCard: "LC98765",
    labourExp: "2026-03-14",
    emiratesId: "784-1990-1234567-1",
    emiratesIdExp: "2026-03-14",
    visa: "V555666",
    visaExp: "2026-03-14",
    reraCard: "BRN54321",
    emaarReg: "Yes",
    damacAccess: "Yes",
    insurance: "MetLife",
    insuranceCard: "INS-EP-001",
    hiredBy: "Natalia Panaskina",
    reraNum: "54321",
    team: "Team A",
  },
  {
    id: 12,
    name: "Natalia Panaskina",
    firstName: "Natalia",
    lastName: "Panaskina",
    secondName: "Alex",
    role: "HR Manager",
    designation: "HR Manager",
    email: "natalia@example.com",
    phone: "+971 50 987 0000",
    dob: "1985-11-10",
    hireDate: "2018-07-01",
    photo: "https://placehold.co/150x150/E5E7EB/6B7280?text=NP",
    department: "HR",
    manager: "Director",
    compensationNotes: "Salary + Performance Bonus.",
    training: [
      { id: "C-2", progress: 100 },
      { id: "C-3", progress: 90 },
    ],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "08:45",
        checkOut: "18:00",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: true,
    notificationLang: "English",
    nationality: "Ukrainian",
    passport: "P654321",
    labourCard: "LC54321",
    labourExp: "2025-06-30",
    emiratesId: "784-1985-7654321-1",
    emiratesIdExp: "2025-06-30",
    visa: "V777888",
    visaExp: "2025-06-30",
    reraCard: "N/A",
    emaarReg: "N/A",
    damacAccess: "N/A",
    insurance: "AXA",
    insuranceCard: "INS-NP-001",
    hiredBy: "Director",
    reraNum: "N/A",
    team: "Team B",
  },
  {
    id: 23,
    name: "Anne Lacad",
    role: "HR Officer",
    email: "anne@example.com",
    phone: "+971 55 444 1212",
    dob: "1992-08-26",
    hireDate: "2023-01-20",
    photo: "https://placehold.co/150x150/E5E7EB/6B7280?text=AL",
    department: "HR",
    manager: "Natalia Panaskina",
    compensationNotes: "Standard salary.",
    training: [
      { id: "C-1", progress: 100 },
      { id: "C-5", progress: 70 },
    ],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "09:15",
        checkOut: "17:45",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: false,
    team: "Team A",
  },
  {
    id: 30,
    name: "Omar Nasser",
    role: "Property Consultant",
    email: "omar@example.com",
    phone: "+971 50 222 3333",
    dob: "1988-10-05",
    hireDate: "2021-09-01",
    photo: "https://placehold.co/150x150/E5E7EB/6B7280?text=ON",
    department: "Agents",
    manager: "Madhu Kumar",
    compensationNotes: "High-performer commission tier.",
    training: [{ id: "C-4", progress: 60 }],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "09:05",
        checkOut: "19:15",
        location: "25.1972, 55.2744",
      },
    ],
    lateShift: true,
    team: "Team B",
  },
  {
    id: 35,
    name: "Sarah Jones",
    role: "Marketing Specialist",
    email: "sarah@example.com",
    phone: "+971 52 123 4567",
    dob: "1995-09-01",
    hireDate: "2024-02-14",
    photo: "https://i.pravatar.cc/150?img=11",
    department: "Marketing",
    manager: "Marketing Manager",
    compensationNotes: "Standard salary.",
    training: [{ id: "C-1", progress: 90 }],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "09:00",
        checkOut: "17:00",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: false,
  },
  {
    id: 42,
    name: "Madhu Kumar",
    role: "Sales Manager",
    email: "madhu@example.com",
    phone: "+971 50 555 1111",
    dob: "1982-05-20",
    hireDate: "2017-11-10",
    photo: "https://i.pravatar.cc/150?img=56",
    department: "Management",
    manager: "Director",
    compensationNotes: "Salary + Team Commission Override.",
    training: [],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "08:50",
        checkOut: "18:30",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: true,
    team: "Team A",
  },
  {
    id: 55,
    name: "Chen Wei",
    role: "Investment Advisor",
    email: "chen@example.com",
    phone: "+971 56 111 8888",
    dob: "1991-03-12",
    hireDate: "2023-08-01",
    photo: "https://i.pravatar.cc/150?img=32",
    department: "Agents",
    manager: "Madhu Kumar",
    compensationNotes: "Focus on international clients.",
    training: [{ id: "C-2", progress: 75 }],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "09:10",
        checkOut: "18:05",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: false,
    team: "Team B",
  },
  {
    id: 62,
    name: "Fatima Al-Sayed",
    role: "Leasing Coordinator",
    email: "fatima@example.com",
    phone: "+971 55 222 7777",
    dob: "1996-07-22",
    hireDate: "2024-05-15",
    photo: "https://i.pravatar.cc/150?img=49",
    department: "Leasing",
    manager: "Leasing Manager",
    compensationNotes: "Standard salary.",
    training: [{ id: "C-1", progress: 100 }],
    attendance: [
      {
        date: "2025-08-25",
        checkIn: "08:55",
        checkOut: "17:35",
        location: "25.2048, 55.2708",
      },
    ],
    lateShift: false,
    team: "Team C",
  },
];

export const catalog = [
 
 
  {
  id: "C-1",
  title: "Welcome Course",
  area: "General",
  level: "Beginner",
  hours: 1,
  lessons: 3,
  description:
    "An essential introduction to Springfield's culture, values, and key personnel. Covers company history, mission, and our commitment to excellence in the UAE real estate market.",
  image:
    "https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=1200",

  // 👇 ye lessonsData add kar
  lessonsData: [
    {
      id: "L-1",
      title: "Introduction to Springfield",
      // videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
      description: "Overview of Springfield’s history, culture and values."
    },
    {
      id: "L-2",
      title: "Mission & Vision",
      // videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
      description: "Understanding our company’s mission and long-term goals."
    },
    {
      id: "L-3",
      title: "Key Personnel",
      // videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
      description: "Meet the leadership team shaping Springfield’s future."
    }
  ]
},

  
 {
  id: "C-2",
  title: "Key Systems & Registers (Dubai)",
  area: "Compliance",
  level: "Intermediate",
  hours: 4,
  lessons: 4,
  description:
    "A deep dive into the Dubai Land Department (DLD) systems, including Trakheesi for permits, and the Oqood portal for off-plan registration. Mandatory for all sales and leasing agents.",
  image:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200",

  lessonsData: [
    {
      id: "L-1",
      title: "Introduction to DLD",
      // videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
      description: "Overview of Dubai Land Department’s role and importance."
    },
    {
      id: "L-2",
      title: "Trakheesi Permits",
      // videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
      description: "Step-by-step guide on generating permits via Trakheesi."
    },
    {
      id: "L-3",
      title: "Oqood Portal",
      // videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
      description: "How to register off-plan transactions using Oqood."
    },
    {
      id: "L-4",
      title: "Ejari Registration",
      // videoUrl: "https://www.youtube.com/embed/tgbNymZ7vqY",
      description: "Understanding Ejari contracts and how to register leases."
    }
  ]
},

  {
    id: "C-3",
    title: "Dubai RE Law Essentials",
    area: "Compliance",
    level: "Intermediate",
    hours: 3,
    lessons: 10,
    description:
      "Covers Law No. 26 of 2007 (Landlord-Tenant Relationship), Form F (MOU), and other critical real estate regulations in Dubai to ensure full compliance.",
    image:
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?q=80&w=1200",
  },
  {
    id: "C-4",
    title: "Community Masterclass (Emaar/Damac)",
    area: "Sales",
    level: "Advanced",
    hours: 5,
    lessons: 14,
    description:
      "Advanced sales techniques and in-depth knowledge of major developer communities like Downtown Dubai, Dubai Hills Estate (Emaar), and DAMAC Hills.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200",
  },
  {
    id: "C-5",
    title: "Lead Handling & Telephony (Bitrix24)",
    area: "Sales",
    level: "Beginner",
    hours: 2,
    lessons: 6,
    description:
      "Mastering lead management in our CRM, Bitrix24. Learn best practices for call scripts, lead nurturing, and converting inquiries into viewings.",
    image:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1200",
  },
];
export const videos = [
  {
    id: "V-1",
    title: "Mastering the Cold Call",
    duration: "8:45 min",
    area: "Sales",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "V-2",
    title: "How to Fill Form F Correctly",
    duration: "12:30 min",
    area: "Compliance",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "V-3",
    title: "Presenting Off-Plan Projects",
    duration: "15:10 min",
    area: "Sales",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "V-4",
    title: "Trakheesi Permit Application Guide",
    duration: "7:20 min",
    area: "Compliance",
    url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];
const certs = [
  {
    id: "CERT-1",
    title: "RERA Certified Broker Card",
    issueDate: "2024-01-15",
    expiry: "2026-01-14",
  },
  {
    id: "CERT-2",
    title: "Certified Off-Plan Specialist",
    issueDate: "2024-03-20",
    expiry: "N/A",
  },
  {
    id: "CERT-3",
    title: "Anti-Money Laundering (AML) Training",
    issueDate: "2025-06-01",
    expiry: "2026-05-31",
  },
];

export const vacations = [
  { employeeId: 35, start: "2025-08-28", end: "2025-09-05", type: "Annual" },
  { employeeId: 30, start: "2025-09-01", end: "2025-09-02", type: "Sick" },
  { employeeId: 55, start: "2025-08-26", end: "2025-09-10", type: "Annual" },
];

let reqCounter = 1401;
const makeId = () => `REQ-${reqCounter++}`;
const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

const OFFICE_LOCATION = { latitude: 25.2048, longitude: 55.2708 };
const GEOLOCATION_THRESHOLD_KM = 0.5;

