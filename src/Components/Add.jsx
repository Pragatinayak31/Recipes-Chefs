import React from "react";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { MyStore } from "../Context/Mycontext";
import { useNavigate } from "react-router";
 import { toast } from 'react-toastify';


const Add = () => {
  const { recipe, setRecipe } = useContext(MyStore);

  const navigate = useNavigate();

  const { register, reset, handleSubmit } = useForm();

  const formSubmit = (data) => {
    let updatedArr = [...recipe, data];
    setRecipe(updatedArr);
    localStorage.setItem("recipe", JSON.stringify(updatedArr));
    
    toast.success("Recipe added successfully!");
    navigate("/");
    reset();
  };

  return (
    <div class="flex justify-center items-center min-h-screen ">
      <form
        onSubmit={handleSubmit(formSubmit)}
        action=""
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-5"
      >
        <h1 class="text-2xl font-bold text-center text-orange-600 mb-2">
          Add a New Recipe
        </h1>

        <input
          {...register("name", { required: true })}
          type="text"
          placeholder="Enter recipe name"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("ingredients", { required: true })}
          type="text"
          placeholder="List your ingredients"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("time", { required: true })}
          type="text"
          placeholder="Cooking time (e.g. 30 mins)"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("level", { required: true })}
          type="text"
          placeholder="Select difficulty (Easy/Medium/Hard)"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("image", { required: true })}
          type="text"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          type="submit"
          placeholder="url"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg shadow-md transition duration-300"
        >
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default Add;
