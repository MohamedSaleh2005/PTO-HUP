
import { FiGrid, FiClipboard, FiCalendar, FiClock, FiUsers, FiBriefcase, FiCheckCircle, FiUser, FiSettings, FiLayers, FiActivity } from "react-icons/fi";
import Dashboard from "../../app/Pages/manager/Dashboard";

export const menuItems = {
  "MANAGER": [
    {
      title: "MAIN MENU",
      items: [
        { label: "Dashboard", icon: FiGrid, path: "/manager/dashboard", element: <Dashboard /> },
      ],
    },
    {
      title: "TEAM MANAGEMENT",
      items: [
        { label: "Team Members", icon: FiUsers, path: "/manager/team-members", element: "</>" },
        { label: "Team Balances", icon: FiCalendar, path: "/manager/team-balances", element: "</>" },
      ],
    },
    {
      title: "LEAVE MANAGEMENT",
      items: [
        { label: "Team Approvals", icon: FiCheckCircle, path: "/manager/team-approvals", element: "</>" },
        { label: "History", icon: FiClock, path: "/manager/history", element: "</>" },
      ],
    },
  ],

  "HR": [
    {
      title: "MAIN MENU",
      items: [
        { label: "Dashboard", icon: FiGrid, path: "/hr/dashboard", element: "</>" },
      ],
    },
    {
      title: "EMPLOYEE MANAGEMENT",
      items: [
        { label: "Employees", icon: FiUsers, path: "/hr/employees", element: "</>" },
        { label: "Departments", icon: FiBriefcase, path: "/hr/departments", element: "</>" },
      ],
    },
    {
      title: "LEAVE MANAGEMENT",
      items: [
        { label: "Leave Types", icon: FiLayers, path: "/hr/leave-types", element: "</>" },
        { label: "Balances", icon: FiCalendar, path: "/hr/balances", element: "</>" },
      ],
    },
  ],

  "EMPLOYEE": [
    {
      title: "MAIN MENU",
      items: [
        { label: "Dashboard", icon: FiGrid, path: "/employee/dashboard", element: "</>" },
        { label: "Profile", icon: FiUser, path: "/employee/profile", element: "</>" },
      ],
    },
    {
      title: "MY LEAVES",
      items: [
        { label: "My Requests", icon: FiClipboard, path: "/employee/my-requests", element: "</>" },
        { label: "My Transactions", icon: FiActivity, path: "/employee/my-transactions", element: "</>" },
      ],
    },
  ],

  "ADMIN": [
    {
      title: "SYSTEM MANAGEMENT",
      items: [
        { label: "Users & Roles", icon: FiSettings, path: "/admin/users-roles", element: "</>" },
      ],
    },
  ],
};
