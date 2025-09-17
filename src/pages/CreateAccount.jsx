
import { useNavigate } from "react-router-dom";


const CreateAccount = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-sm w-full p-6 bg-white rounded-lg shadow-md space-y-4">
      <h1 className="text-xl font-bold">Create your PopX account</h1>
      <div className="space-y-3">
        <div>
          <label className="block text-purple-600 text-sm mb-1">Full Name*</label>
          <input type="text" placeholder="Enter full name" className="w-full border border-gray-300 rounded-lg p-2"/>
        </div>
        <div>
          <label className="block text-purple-600 text-sm mb-1">Phone number*</label>
          <input type="text" placeholder="Enter phone number" className="w-full border border-gray-300 rounded-lg p-2"/>
        </div>
        <div>
          <label className="block text-purple-600 text-sm mb-1">Email address*</label>
          <input type="email" placeholder="Enter email" className="w-full border border-gray-300 rounded-lg p-2"/>
        </div>
        <div>
          <label className="block text-purple-600 text-sm mb-1">Password*</label>
          <input type="password" placeholder="Enter password" className="w-full border border-gray-300 rounded-lg p-2"/>
        </div>
        <div>
          <label className="block text-purple-600 text-sm mb-1">Company name</label>
          <input type="text" placeholder="Enter company name" className="w-full border border-gray-300 rounded-lg p-2"/>
        </div>
        <div>
          <label className="block text-purple-600 text-sm mb-1">Are you an Agency?*</label>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-1">
              <input type="radio" name="agency" className="text-purple-600"/>
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-1">
              <input type="radio" name="agency" className="text-purple-600"/>
              <span>No</span>
            </label>
          </div>
        </div>
      </div>
      <button onClick={() => navigate("/account-setting")} className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
        Create Account
      </button>
    </div>
  );
};

export default CreateAccount;
