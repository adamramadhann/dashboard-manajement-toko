import { 
    UserOutlined,
    LogoutOutlined,
  } from "@ant-design/icons";
  import { Dropdown, Avatar, Space } from "antd";
  import React from "react";
import { Link } from "react-router-dom";
  
  const HeaderBar = ({  title = "Dashboard" }) => {
    const items = [
      {
        key: "profile",
        icon: <UserOutlined />,
        label: (
            <Link to={'/profile'}>
                Profile
            </Link>
        ),
      }, 
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: (
            <button onClick={() => alert('logout di click')}>
                Logout
            </button>
        ),
      },
    ];
  
    return (
      <div
        className="flex items-center px-10 justify-between bg-white shadow-sm"
        style={{ height: 64 }}
      >
        {/* Left */}
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold m-0">{title}</h1>
        </div>
  
        {/* Right */}
        <Dropdown menu={{ items }} placement="bottomRight">
          <Space className="cursor-pointer">
            <Avatar icon={<UserOutlined />} />
            <span className="font-medium">Adam</span>
          </Space>
        </Dropdown>
      </div>
    );
  };
  
  export default HeaderBar;
  