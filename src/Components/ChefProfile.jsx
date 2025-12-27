import React, { useContext } from "react";
import { MyStore } from "../Context/Mycontext";

const ChefProfile = () => {
  const { chef } = useContext(MyStore);

  if (!chef || chef.length == 0) {
    return <p className="text-center text-gray-500">No chef added yet</p>;
  }
  return (
    <div className="flex flex-wrap gap-6 p-6">
      {chef.map((e, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl shadow-md overflow-hidden w-80 transform transition duration-300 hover:scale-105 hover:shadow-lg"
        >
          <div className="h-56 w-full bg-gray-100 flex items-center justify-center">
            <img
              src={e.image}
              alt="chef"
              className="object-cover h-full w-full"
            />
          </div>

          <div className="p-4 flex flex-col gap-2 text-gray-800">
            <h1 className="text-xl font-semibold text-gray-900">{e.name}</h1>

            <div className="text-sm text-gray-600">
              <span className="font-medium text-gray-700">Age:</span> {e.age}
            </div>

            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <p className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                {e.gender}
              </p>
              <p className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                {e.experience}
              </p>
              <p className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                {e.expertise}
              </p>
            </div>

            <button>Hire me </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChefProfile;
