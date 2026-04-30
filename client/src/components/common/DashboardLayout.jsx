import Sidebar from "./Sidebar";

import Topbar from "./Topbar";

const DashboardLayout = ({
  children,
}) => {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <Topbar />

        <div className="page-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;