import React from "react";
import { useNavigate } from "react-router-dom";

const steps = [1, 2, 3, 4, 5];

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-sm w-full p-6 bg-white rounded-lg shadow-md space-y-6 text-center">
      <div className="flex flex-col items-center space-y-2">
        {steps.map((step) => (
          <div key={step} className="w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center">
            {step}
          </div>
        ))}
      </div>

      <h1 className="text-2xl font-bold">Welcome to PopX</h1>
      <p className="text-gray-600 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button onClick={() => navigate("/CreateAccount")} className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition">
        Create Account
      </button>
      <button onClick={() => navigate("/login")} className="w-full bg-purple-200 text-purple-800 py-3 rounded-lg hover:bg-purple-300 transition">
        Already Registered? Login
      </button>
    </div>
  );
};

export default Welcome;
