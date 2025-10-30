import React, { useState, useContext, useRef, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  HomeIcon,
  UsersIcon,
  TruckIcon,
  UserCircleIcon,
  WrenchIcon,
  UserGroupIcon,
  BriefcaseIcon,
  BuildingOfficeIcon,
  WrenchScrewdriverIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  Bars3Icon,
  ChevronDownIcon,
  ChevronRightIcon,
  ArrowRightStartOnRectangleIcon,
} from "@heroicons/react/24/outline";
import defaultUserImg from "../assets/default-user.png";

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({
    trucks: false,
    client: false,
    tools: false,
  });
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <HomeIcon className="h-5 w-5 mr-2" />,
      access: ["admin", "superadmin", "customer"],
    },
    {
      name: "Users",
      path: "/users",
      icon: <UsersIcon className="h-5 w-5 mr-2" />,
      access: ["admin", "superadmin"],
    },
  ];

  const truckMenu = [
    {
      name: "Trucks",
      path: "/trucks",
      icon: <TruckIcon className="h-5 w-5 mr-2" />,
    },
    {
      name: "Truck Owner",
      path: "/truck-owners",
      icon: <UserCircleIcon className="h-5 w-5 mr-2" />,
    },
    {
      name: "Truck Driver",
      path: "/truck-drivers",
      icon: <WrenchIcon className="h-5 w-5 mr-2" />,
    },
  ];

  const clientMenu = [
    {
      name: "Agent",
      path: "/agents",
      icon: <UserGroupIcon className="h-5 w-5 mr-2" />,
    },
    {
      name: "Broker",
      path: "/brokers",
      icon: <BriefcaseIcon className="h-5 w-5 mr-2" />,
    },
    {
      name: "Consignor-Consignee",
      path: "/consignor-consignee",
      icon: <BuildingOfficeIcon className="h-5 w-5 mr-2" />,
    },
  ];

  const toolsMenu = [
    {
      name: "Loading Slip",
      path: "/tools/do",
      icon: <ClipboardDocumentListIcon className="h-5 w-5 mr-2" />,
    },
    {
      name: "Builty",
      path: "/builty",
      icon: <DocumentTextIcon className="h-5 w-5 mr-2" />,
    },
  ];

  const collapsibleMenus = [
    { key: "trucks", title: "Truck Details", icon: TruckIcon, items: truckMenu, access: ["admin", "superadmin"], },
    { key: "client", title: "Client", icon: UserGroupIcon, items: clientMenu, access: ["admin", "superadmin"], },
    { key: "tools", title: "Tools", icon: WrenchScrewdriverIcon, items: toolsMenu, access: ["admin", "superadmin"], },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-64"} md:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h1 className="text-xl font-semibold text-blue-600">Admin Panel</h1>
          <button
            className="md:hidden text-gray-600"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* Menu */}
        <nav className="mt-6 space-y-1">
          {/* Static Menu Items */}
          {menuItems.map(
            (item) =>
              item.access.includes(user?.user_type) && (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-6 py-2 text-gray-700 rounded-md transition ${
                    location.pathname === item.path
                      ? "bg-blue-100 text-blue-600 font-semibold"
                      : "hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              )
          )}

          {/* Collapsible Menus */}
          {collapsibleMenus
            .filter((menu) => menu.access.includes(user?.user_type))
            .map((menu) => {
              const Icon = menu.icon;
              return (
                <div key={menu.key}>
                  <button
                    onClick={() => toggleMenu(menu.key)}
                    className="flex w-full items-center justify-between px-6 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-md transition"
                  >
                    <span className="flex items-center">
                      <Icon className="h-5 w-5 mr-2" />
                      {menu.title}
                    </span>
                    {openMenus[menu.key] ? (
                      <ChevronDownIcon className="h-4 w-4" />
                    ) : (
                      <ChevronRightIcon className="h-4 w-4" />
                    )}
                  </button>

                  {openMenus[menu.key] && (
                    <div className="ml-8 mt-1 space-y-1 border-l pl-4 border-blue-100">
                      {menu.items.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center px-4 py-2 text-sm rounded-md transition ${
                            location.pathname === item.path
                              ? "bg-blue-100 text-blue-600 font-semibold"
                              : "hover:bg-blue-50 hover:text-blue-600"
                          }`}
                        >
                          {item.icon}
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top Navbar */}
        <header className="flex items-center justify-between bg-white px-4 py-3 shadow-sm sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <button
              className="md:hidden text-gray-700"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
            <h2 className="text-lg font-semibold capitalize">
              {location.pathname.split("/")[1] || "Dashboard"}
            </h2>
          </div>

          {/* User dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 focus:outline-none"
            >

              <img
                src={
                  user?.profile_pic
                    ? user.profile_pic
                    : defaultUserImg
                }
                alt="User"
                className="h-9 w-9 rounded-full object-cover border border-gray-300"
              />

              <ChevronDownIcon
                className={`h-4 w-4 text-gray-500 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                <div className="px-4 py-2 text-gray-700 text-sm border-b">
                  <p className="font-semibold">{user?.name || user?.mobile}</p>
                  <p className="text-xs text-gray-500 capitalize">
                    {user?.user_type}
                  </p>
                </div>

                <button
                  onClick={() => {
                    navigate("/profile");
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 transition"
                >
                  Profile
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition flex items-center gap-2"
                >
                  <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
