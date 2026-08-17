import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./context/AuthContext";
import App from "./App";
import { Toaster } from "react-hot-toast";
import ThemeProvider from "./context/ThemeContext";
import "./styles/global.css";
import "./styles/navbar.css";

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>
  <ThemeProvider>
    <AuthProvider>
      <Toaster position="top-right" reverseOrder={false} toastOptions={{
            duration:3000}}/>
      <App />
    </AuthProvider>
  </ThemeProvider>
  </BrowserRouter>,
);
