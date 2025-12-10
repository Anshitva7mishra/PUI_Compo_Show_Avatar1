import React, { useState } from "react";
import * as Avatars from "./index";

const AvatarGrid = ({ onSelect }) => {
  const [gender, setGender] = useState("male");
  const [selectedId, setSelectedId] = useState(null);

  const maleList = ["Male1", "Male2", "Male3", "Male4", "Male5"];
  const femaleList = ["Female1", "Female2", "Female3", "Female4", "Female5"];

  const currentList = gender === "male" ? maleList : femaleList;

  const handleSelect = (id, ComponentName) => {
    setSelectedId(id);
    if (onSelect) onSelect(ComponentName);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
      {/* Gender Tabs */}
      <div className="flex p-1 mb-8 bg-gray-100 rounded-full">
        <button
          onClick={() => setGender("male")}
          className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${
            gender === "male"
              ? "bg-white text-blue-600 shadow-md"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Male
        </button>
        <button
          onClick={() => setGender("female")}
          className={`px-8 py-2 rounded-full text-sm font-bold transition-all ${
            gender === "female"
              ? "bg-white text-pink-500 shadow-md"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Female
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {currentList.map((compName, index) => {
          const AvatarComponent = Avatars[compName];
          const isSelected = selectedId === index;

          return (
            <div key={compName} className="flex flex-col items-center gap-3">
              <div
                className={`p-1 rounded-full transition-all duration-300 ${
                  isSelected
                    ? `ring-4 ring-offset-2 ${
                        gender === "male" ? "ring-blue-400" : "ring-pink-400"
                      }`
                    : "hover:opacity-80"
                }`}
              >
                <AvatarComponent
                  className="w-24 h-24 lg:w-28 lg:h-28"
                  onClick={() => handleSelect(index, compName)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AvatarGrid;
