// src/pages/Login.js
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-sm w-full p-6 bg-white rounded-lg shadow-md space-y-4">
      <h1 className="text-xl font-bold">Signin to your PopX account</h1>
      <p className="text-gray-600 text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <div className="space-y-4">
        <div>
          <label className="block text-purple-600 text-sm mb-1">Email Address</label>
          <input type="email" placeholder="Enter email address" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
        </div>
        <div>
          <label className="block text-purple-600 text-sm mb-1">Password</label>
          <input type="password" placeholder="Enter password" className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
        </div>
        <button onClick={() => navigate("/account-setting")} className="w-full bg-gray-400 text-white py-2 rounded-lg cursor-not-allowed">
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
