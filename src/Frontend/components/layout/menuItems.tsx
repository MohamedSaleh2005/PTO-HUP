import { FiGrid, FiClipboard, FiCalendar, FiClock, FiUsers, FiBriefcase } from "react-icons/fi";
import ManagerDashboard from "../../app/Pages/dashboards/ManagerDashboard";
import HRDashboard from "../../app/Pages/dashboards/HRDashboard";

export const menuItems = [
  {
    title: "MAIN MENU",
    items: [
      { label: "Dashboard", icon: FiGrid, path: "/dashboards/ManagerDashboard",  element: <ManagerDashboard />,},
      // { label: "Dashboard", icon: FiGrid, path: "/dashboards/HRDashboard",  element: <HRDashboard />,},
      { label: "Leave Requests", icon: FiClipboard, path: "/leave-requests", },
      { label: "Leave Balance", icon: FiCalendar, path: "/leave-balance", },
      { label: "Leave History", icon: FiClock, path: "/leave-history", },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Employees", icon: FiUsers, path: "/employees", },
      { label: "Departments", icon: FiBriefcase, path: "/departments", },
    ],
  },
]