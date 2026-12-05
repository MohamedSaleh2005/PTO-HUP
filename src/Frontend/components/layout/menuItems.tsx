
import { FiGrid, FiClipboard, FiCalendar, FiClock, FiUsers, FiBriefcase, FiCheckCircle, FiUser, FiSettings, FiLayers, FiActivity } from "react-icons/fi";
import Dashboard from "../../app/Pages/management/Dashboard";
import TeamApprovals from "../../app/Pages/management/Team-Approvals";
import VacHistory from "../../app/Pages/management/Vac-History";
import TeamBalances from "../../app/Pages/management/Team-Balances";
import TeamMembers from "../../app/Pages/management/Team-Members";
import HRDashboard from "../../app/Pages/personnel/HR-Dashboard";
import HREmployees from "../../app/Pages/personnel/HR-Employees";
import HRDepartments from "../../app/Pages/personnel/HR-Departments";
import HRLeaveTypes from "../../app/Pages/personnel/HR-LeaveTypes";
import HRBalances from "../../app/Pages/personnel/HR-Balances";
import MYDashboard from "../../app/Pages/employee/MY-Dashboard";
import MYProfile from "../../app/Pages/employee/MY-Profile";
import MYRequests from "../../app/Pages/employee/MY-Requests";
import MYTransactions from "../../app/Pages/employee/MY-Transactions";
import UsersRoles from "../../app/Pages/roles/Users-Roles";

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
        { label: "Team Members", icon: FiUsers, path: "/manager/team-members", element: <TeamMembers /> },
        { label: "Team Balances", icon: FiCalendar, path: "/manager/team-balances", element: <TeamBalances /> },
      ],
    },
    {
      title: "LEAVE MANAGEMENT",
      items: [
        { label: "Team Approvals", icon: FiCheckCircle, path: "/manager/team-approvals", element: <TeamApprovals /> },
        { label: "History", icon: FiClock, path: "/manager/vac-history", element: <VacHistory /> },
      ],
    },
  ],

  "HR": [
    {
      title: "MAIN MENU",
      items: [
        { label: "Dashboard", icon: FiGrid, path: "/personnel/dashboard", element: <HRDashboard /> },
      ],
    },
    {
      title: "EMPLOYEE MANAGEMENT",
      items: [
        { label: "Employees", icon: FiUsers, path: "/personnel/employees", element: <HREmployees /> },
        { label: "Departments", icon: FiBriefcase, path: "/personnel/departments", element: <HRDepartments /> },
      ],
    },
    {
      title: "LEAVE MANAGEMENT",
      items: [
        { label: "Leave Types", icon: FiLayers, path: "/personnel/leave-types", element: <HRLeaveTypes /> },
        { label: "Balances", icon: FiCalendar, path: "/personnel/balances", element: <HRBalances /> },
      ],
    },
  ],

  "EMPLOYEE": [
    {
      title: "MAIN MENU",
      items: [
        { label: "Dashboard", icon: FiGrid, path: "/employee/dashboard", element: <MYDashboard /> },
        { label: "My Profile", icon: FiUser, path: "/employee/profile", element: <MYProfile /> },
      ],
    },
    {
      title: "MY LEAVES",
      items: [
        { label: "My Requests", icon: FiClipboard, path: "/employee/my-requests", element: <MYRequests /> },
        { label: "My Transactions", icon: FiActivity, path: "/employee/my-transactions", element: <MYTransactions /> },
      ],
    },
  ],

  "ADMIN": [
    {
      title: "SYSTEM MANAGEMENT",
      items: [
        { label: "Users & Roles", icon: FiSettings, path: "/roles/users-roles", element: <UsersRoles /> },
      ],
    },
  ],
};
