import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { MyStoreProvider } from "./Context/Mycontext.jsx";
 import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <MyStoreProvider>
      <App />
      <ToastContainer />
    </MyStoreProvider>
  </BrowserRouter>
);
