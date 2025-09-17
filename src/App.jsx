import React from "react";
import {   Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import AccountSetting from "./pages/AccountSetting";

function App() {
  return (
    
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/CreateAccount" element={<CreateAccount />} />
          <Route path="/AccountSetting" element={<AccountSetting />} />
        </Routes>
      </div>
    
  );
}

export default App;
