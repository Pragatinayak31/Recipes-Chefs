import { useState } from "react";
import { Children } from "react";
import { createContext } from "react";

export const MyStore = createContext();

export const MyStoreProvider = ({ children }) => {
  const [recipe, setRecipe] = useState(()=>{
    let arr = localStorage.getItem("recipe" )
    return arr ? JSON.parse(arr) : []
  });
  const [chef, setChef] = useState(()=>{
    let arr2 = localStorage.getItem("chef" )
    return arr2 ? JSON.parse(arr2) : []
  });
  const [showForm, setShowForm] = useState(false);

  return (
    <MyStore.Provider
      value={{ recipe, setRecipe, chef, setChef, showForm, setShowForm }}
    >
      {children}
    </MyStore.Provider>
  );
};
