import { Routes, Route } from "react-router-dom";

import AuthPage from '../auth/AuthPage';
import Layout from './Pages/layout';
import { menuItems } from "../components/layout/menuItems";

export default function App() {
  return (
    <Routes>

      {/* Authentication Pages */}
      <Route path="/" element={<AuthPage />} />

      {/* Application Pages */}
      <Route element={<Layout />}>
        {menuItems["MANAGER"].flatMap((group) =>
          group.items.map((item) => (
            <Route key={item.path} path={item.path} element={item.element} />
          ))
        )}
      </Route>

    </Routes>
  );
}