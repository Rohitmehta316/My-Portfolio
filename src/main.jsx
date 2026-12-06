import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
const NotFound = () => (
  <div className="grid min-h-screen place-items-center text-center">
    <div>
      <p className="grad-text text-7xl font-bold">404</p>
      <p className="mt-3 text-muted">This page doesn’t exist.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Back home
      </Link>
    </div>
  </div>
);
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
