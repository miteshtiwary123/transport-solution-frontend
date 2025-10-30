import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

// Dashboard & User
import Dashboard from "./components/Dashboard";
import Login from "./components/user/Login";
import Register from "./components/user/Register";
import UserList from "./components/user/UserList";
import Profile from "./components/user/Profile";

// Truck Module
import TruckList from "./components/truck/TruckList";
import TruckForm from "./components/truck/TruckForm";
import TruckOwnerList from "./components/truck/TruckOwnerList";
import TruckDriverList from "./components/truck/TruckDriverList";

// tools
import DOForm from "./components/tools/DOForm";
import DOPreview from "./components/tools/DOPreview";

// Client Module
import AgentList from "./components/client/AgentList";
import BrokerList from "./components/client/BrokerList";
import ConsignorConsigneeList from "./components/client/ConsignorConsigneeList";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Layout>
                  <Routes>
                    {/* Dashboard */}
                    <Route path="/dashboard" element={<Dashboard />} />

                    {/* Users */}
                    <Route path="/users" element={<UserList />} />
                    <Route path="/profile" element={<Profile />} />

                    {/* Truck Module */}
                    <Route path="/truck-owners" element={<TruckOwnerList />} />
                    <Route path="/truck-drivers" element={<TruckDriverList />} />
                    <Route path="/trucks" element={<TruckList />} />
                    <Route path="/trucks/add" element={<TruckForm />} />
                    <Route path="/trucks/edit/:id" element={<TruckForm />} />

                    {/* tools */}
                    <Route path="/tools/do" element={<DOForm />} />
                    <Route path="/tools/do/preview" element={<DOPreview />} />

                    {/* Client Module */}
                    <Route path="/agents" element={<AgentList />} />
                    <Route path="/brokers" element={<BrokerList />} />
                    <Route
                      path="/consignor-consignee"
                      element={<ConsignorConsigneeList />}
                    />
                  </Routes>
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
