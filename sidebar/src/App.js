import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminLayout from "./components/AdminLayout";
import User from "./components/User";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<h2>Dashboard Page</h2>} />
          <Route path="users" element={<User />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;