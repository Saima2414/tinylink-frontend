import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";

import App from "./App.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CodeStats from "./pages/CodeStats.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Home -> Dashboard */}
        <Route path="/" element={<App />}>
          <Route index element={<Dashboard />} />
          <Route path="code/:code" element={<CodeStats />} />
        </Route>

        {/* Fallback for unknown routes */}
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
