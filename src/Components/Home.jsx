import React from "react";
import { useContext } from "react";
import { MyStore } from "../Context/Mycontext";
import RecipeCard from "./RecipeCard";

const Home = () => {
  const { recipe } = useContext(MyStore);

  return (
    <div className="flex flex-wrap  w-full min-h-screen bg-gray-50 p-6">
      {recipe.length === 0 ? (
        <p className="text-gray-500 text-lg">No recipes added yet</p>
      ) : (
        <RecipeCard />
      )}
    </div>
  );
};

export default Home;
