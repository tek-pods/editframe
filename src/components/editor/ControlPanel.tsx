import React from "react";

export const ControlPanel = () => {
  return (
    <div className="p-4 bg-gray-900 text-white rounded-lg border border-gray-800 shadow-xl">
      <h2 className="text-xl font-bold mb-4">Control Panel</h2>
      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Campaign Name</label>
          <input 
            type="text" 
            defaultValue="Nova AI Launch"
            className="bg-black border border-gray-700 rounded p-2 text-white focus:border-yellow-500 outline-none"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm text-gray-400">Primary Color</label>
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded bg-yellow-400 cursor-pointer border-2 border-white"></div>
            <div className="w-8 h-8 rounded bg-blue-500 cursor-pointer border-2 border-transparent"></div>
            <div className="w-8 h-8 rounded bg-purple-500 cursor-pointer border-2 border-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
