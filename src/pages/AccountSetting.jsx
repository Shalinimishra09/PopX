import React from 'react';
const AccountSetting = () => {
  return (
    <div className="max-w-sm w-full p-6 bg-white rounded-lg shadow-md space-y-4">
      <h2 className="font-bold text-lg">Account Settings</h2>
      <div className="flex items-center space-x-4">
        <img src="https://via.placeholder.com/60" alt="Profile" className="rounded-full w-16 h-16"/>
        <div>
          <h3 className="font-semibold">Marry Doe</h3>
          <p className="text-sm text-gray-600">marry@gmail.com</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam.
      </p>
    </div>
  );
};

export default AccountSetting;
