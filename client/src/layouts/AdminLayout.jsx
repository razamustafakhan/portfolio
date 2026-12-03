import React from "react";
import Sidebar from "../components/sidebar/Sidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-6">{children}</div>
    </div>
  );
};

export default AdminLayout;
