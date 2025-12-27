import React, { useContext } from "react";
import ChefProfile from "./ChefProfile";
import ChefForm from "./ChefForm";
import { MyStore } from "../Context/Mycontext";

const Chef = () => {
  const {  showForm, setShowForm } = useContext(MyStore);

  return (
    <div className="flex flex-col   min-h-screen bg-gray-50 p-6">
      {!showForm && (
        <button
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-5 rounded-lg shadow-md transition duration-300 mb-6 w-50"
          onClick={() => setShowForm(true)}
        >
          Add more chefs
        </button>
      )}

      {showForm ? <ChefForm /> : <ChefProfile />}
    </div>
  );
};

export default Chef;
