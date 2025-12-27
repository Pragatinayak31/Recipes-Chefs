import React, { useContext } from "react";
import { MyStore } from "../Context/Mycontext";
import { useForm } from "react-hook-form";

const ChefForm = () => {
  const {chef , setChef, setShowForm } = useContext(MyStore);
  const { register, reset, handleSubmit } = useForm();

  const formSubmit = (data) => {
    let updatedArr2 = [...chef , data]
    setChef(updatedArr2);
    localStorage.setItem("chef" , JSON.stringify(updatedArr2));
    // toast.success("Chef added successfully!"); 
    reset();
    setShowForm(false);
  };

  return (
    <div class="flex   w-200 ">
      <form
        onSubmit={handleSubmit(formSubmit)}
        action=""
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-5"
      >
        <input
          {...register("name", { required: true })}
          type="text"
          placeholder="Enter Chef name"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("age", { required: true })}
          type="text"
          placeholder="Age"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("gender", { required: true })}
          type="text"
          placeholder="Gender"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("experience", { required: true })}
          type="text"
          placeholder="Experience"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("expertise", { required: true })}
          type="text"
          placeholder="Expertise"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <input
          {...register("image", { required: true })}
          type="text"
          placeholder="url"
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />

        <button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg shadow-md transition duration-300"
        >
          Hire me
        </button>
      </form>
    </div>
  );
};

export default ChefForm;
