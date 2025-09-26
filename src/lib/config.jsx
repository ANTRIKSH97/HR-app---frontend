import { 
  FileText, ListChecks, Clock, CalendarCheck, GraduationCap, BookOpen, 
  Plane, Gift, User2, UserMinus, FileSpreadsheet, CircleDot, Search 
} from "lucide-react";

export const brand = {
  primary: "#00205B",
  primaryDark: "#001B3F",
  accentRed: "#E30613",
  surface: "#FFFFFF",
  panel: "#F5F7FA",
  border: "#E5E7EB",
  text: "#111827",
  muted: "#6B7280",
  success: "#10B981",
  danger: "#EF4444",
  warning: "#F59E0B",
  primaryLight: "#E9F3FF",
};

const Card = ({ c = "", children, ...p }) => (
  <div
    className={`rounded-2xl bg-white border shadow-sm ${c}`}
    style={{ borderColor: brand.border }}
    {...p}
  >
    {children}
  </div>
);
const CardBody = ({ c = "", children }) => (
  <div className={`p-5 ${c}`}>{children}</div>
);
const Button = ({ c = "", v = "primary", children, ...p }) => {
  const base =
    "px-4 py-2 rounded-xl text-sm font-medium transition focus:outline-none focus:ring-2 whitespace-nowrap";
  const styles = {
    primary: { background: brand.primary, color: "#fff" },
    outline: {
      background: "#fff",
      color: brand.primary,
      border: `1px solid ${brand.border}`,
    },
    subtle: {
      background: brand.panel,
      color: brand.text,
      border: `1px solid ${brand.border}`,
    },
    danger: { background: brand.danger, color: "#fff" },
  };
  return (
    <button className={`${base} ${c}`} style={styles[v]} {...p}>
      {children}
    </button>
  );
};
const Input = ({ c = "", ...p }) => (
  <input
    className={`w-full rounded-xl px-3 py-2 text-sm border focus:outline-none ${c}`}
    style={{ borderColor: brand.border, background: brand.surface }}
    {...p}
  />
);
const Select = ({ c = "", children, ...p }) => (
  <select
    className={`w-full rounded-xl px-3 py-2 text-sm border bg-white focus:outline-none ${c}`}
    style={{ borderColor: brand.border, background: brand.surface }}
    {...p}
  >
    {children}
  </select>
);
const Textarea = ({ c = "", ...p }) => (
  <textarea
    className={`w-full rounded-xl px-3 py-2 text-sm border bg-white focus:outline-none ${c}`}
    rows={4}
    style={{ borderColor: brand.border, background: brand.surface }}
    {...p}
  />
);
const Badge = ({ tone = "default", children }) => {
  const map = {
    default: brand.panel,
    info: brand.primaryLight,
    success: "#EBFBF5",
    danger: "#FEF2F2",
    warn: brand.primaryLight,
  };
  const col = {
    default: brand.text,
    info: brand.primary,
    success: "#065F46",
    danger: "#991B1B",
    warn: brand.accentRed,
  }[tone];
  return (
    <span
      className="px-2 py-1 text-xs rounded-full font-medium"
      style={{ background: map[tone], color: col }}
    >
      {children}
    </span>
  );
};
const Field = ({ label, required, children, hint }) => (
  <label className="text-sm block">
    <div className="mb-1 text-gray-600">
      {label} {required && <span className="text-red-500">*</span>}
    </div>
    {children}
    {hint && <div className="text-xs text-gray-400 mt-1">{hint}</div>}
  </label>
);

export const approvalPaths = {
  salary: ["Manager", "HR"],
  noc: ["Manager", "HR", "Director"],
  leave_Agents: ["Manager", "Madhu Kumar", "HR"],
  leave_Marketing: ["Marketing Manager", "HR"],
  leave_default: ["Manager", "HR"],
  onboarding: ["HR", "IT", "Manager"],
  offboarding: ["Manager", "IT", "HR", "Finance"],
};
const nextStatus = (current, path) => {
  if (!current) return `${path[0]} Pending`;
  const idx = path.findIndex((p) => current.startsWith(p));
  if (idx === -1) return `${path[0]} Pending`;
  if (current.endsWith("Approved") && idx < path.length - 1)
    return `${path[idx + 1]} Pending`;
  if (current.endsWith("Pending")) return `${path[idx]} Approved`;
  return "Final Approved";
};
const NAV_AGENT = [
  { key: "salary", label: "Salary Certificate", icon: <FileText size={18} /> },
  { key: "noc", label: "NOC Certificate", icon: <FileText size={18} /> },
  { key: "requests", label: "My Requests", icon: <ListChecks size={18} /> },
  { key: "leave", label: "Leave Application", icon: <Clock size={18} /> },
  {
    key: "attendance",
    label: "My Attendance",
    icon: <CalendarCheck size={18} />,
  },
  {
    key: "training",
    label: "My Training Path",
    icon: <GraduationCap size={18} />,
  },
  { key: "academy", label: "Academy", icon: <BookOpen size={18} /> },
];

export const NAV_HR = [
  { key: "vacations", label: "Vacation List", icon: <Plane size={18} /> },
  { key: "birthdays", label: "Birthdays & Anniv.", icon: <Gift size={18} /> },
  {
    key: "training",
    label: "Training Paths",
    icon: <GraduationCap size={18} />,
  },
  { key: "attendance", label: "Attendance", icon: <CalendarCheck size={18} /> },
  { key: "academy", label: "Academy", icon: <BookOpen size={18} /> },
  { key: "onboarding", label: "Onboarding", icon: <User2 size={18} /> },
  { key: "offboarding", label: "Offboarding", icon: <UserMinus size={18} /> },
  {
    key: "documents",
    label: "Docs Center",
    icon: <FileSpreadsheet size={18} />,
  },
  {
    key: "approvals",
    label: "Approvals Center",
    icon: <CircleDot size={18} />,
  },
  { key: "directory", label: "Directory", icon: <Search size={18} /> },
];

