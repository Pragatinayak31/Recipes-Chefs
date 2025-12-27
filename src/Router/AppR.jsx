import React from "react";
import { Route, Routes } from "react-router";
import Home from "../Components/Home";
import Chef from "../Components/Chef";
import Add from "../Components/Add";

const AppR = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/chef" element={<Chef />}></Route>
        <Route path="/add" element={<Add/>}></Route>
      </Routes>
    </div>
  );
};

export default AppR;
