import React from "react";
import { Navigate, Routes, Route } from "react-router-dom";
import HomePage from "./HomePage";
import ProjectPage from "./ProjectPage";
import NotFoundPage from "./NotFoundPage";
import "./index.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      {/* These used to be pages of their own. */}
      <Route path="/work" element={<Navigate to="/#work" replace />} />
      <Route path="/experience" element={<Navigate to="/#about" replace />} />
      <Route path="/work/kapuli-mobile-app" element={<Navigate to="/work/kapuli" replace />} />
      {/* Projects that were taken off the site. */}
      <Route path="/work/a-taste-of-heaven" element={<Navigate to="/#work" replace />} />
      <Route path="/work/subee-clothing" element={<Navigate to="/#work" replace />} />
      <Route path="/work/oneapp-mobile-banking" element={<Navigate to="/#work" replace />} />
      <Route path="/work/:id" element={<ProjectPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
