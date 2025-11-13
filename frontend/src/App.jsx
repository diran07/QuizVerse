import React from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import MyResultPage from "./pages/MyResultPage";
import axios from "axios";

function RequireAuth({ children }) {
  const token = localStorage.getItem("token") ||
      localStorage.getItem("authToken"); // or "token"
  const isLoggedIn = token && token !== "undefined" && token.length > 10;
  const location = useLocation();

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/result"
        element={
          <RequireAuth>
            <MyResultPage />
          </RequireAuth>
        }
      />
    </Routes>
  );
};

export default App;
