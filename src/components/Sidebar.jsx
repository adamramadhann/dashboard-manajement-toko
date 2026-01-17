import {
    ContainerOutlined,
    DesktopOutlined,
    PieChartOutlined,
  } from "@ant-design/icons";
  import { Button, Menu } from "antd";
  import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
  
  const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
  
    const items = [
      { key: "/", icon: <PieChartOutlined />, label: "Dashboard" },
      { key: "/product", icon: <DesktopOutlined />, label: "Monitoring" },
      { key: "/profile", icon: <ContainerOutlined />, label: "Reports" },
    ];
  
    return (
      <aside
        className={`
          h-screen bg-[#001529] text-white
          transition-all duration-300
          ${collapsed ? "w-[80px]" : "w-[220px]"}
        `}
      >
        {/* Header / Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          {!collapsed && (
            <span className="text-lg font-semibold">Dashboard</span>
          )}
  
          <Button
            type="text"
            onClick={() => setCollapsed(!collapsed)}
            className="text-white hover:bg-white/10"
          >
            <img src="/vite.svg" alt="logo" className="w-6 h-6" />
          </Button>
        </div>
  
        {/* Menu */}
        <Menu
          theme="dark"
          mode="inline"
          inlineCollapsed={collapsed}
          selectedKeys={[location.pathname]}
          onClick={({ key }) => navigate(key)}
          items={items}
          defaultSelectedKeys={["1"]}
          className="border-none"
        />
      </aside>
    );
  };
  
  export default Sidebar;
  