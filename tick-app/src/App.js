import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';

// Placeholder components for other routes
const ProjectPlanning = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Project Planning Page</div>;
const PreFabricationTracking = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Pre-fabrication Tracking Page</div>;
const InventoryManagement = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Inventory Management Page</div>;
const QualityAssurance = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Quality Assurance Page</div>;
const Documentation = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Documentation Page</div>;
const Sales = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Sales Page</div>;
const Reporting = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Reporting Page</div>;
const Settings = () => <div style={{ marginLeft: 230, marginTop: 80, padding: 32 }}>Settings Page</div>;

const App = () => {
  // Simulate authentication state (replace with real logic)
  // const [isLoggedIn, setIsLoggedIn] = React.useState(true);

  return (
    <Router>
      <Routes>
        {/* {!isLoggedIn ? (
          <Route path="*" element={<Login />} />
        ) : ( */}
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/project-planning" element={<ProjectPlanning />} />
            <Route path="/pre-fabrication-tracking" element={<PreFabricationTracking />} />
            <Route path="/inventory-management" element={<InventoryManagement />} />
            <Route path="/quality-assurance" element={<QualityAssurance />} />
            <Route path="/documentation" element={<Documentation />} />
            <Route path="/sales" element={<Sales />} />
            <Route path="/reporting" element={<Reporting />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        {/* )} */}
      </Routes>
    </Router>
  );
};

export default App;