import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CreateProject from "./pages/CreateProject";
import FormResponse from "./pages/FormResponse";
import FormSubmissions from "./pages/FormSubmissions";

const App: React.FC = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<CreateProject />} />
      <Route path="/edit/:id" element={<CreateProject />} />
      <Route path="/form/:id" element={<FormResponse />} />
      <Route path="/submissions/:id" element={<FormSubmissions />} />
    </Routes>
  </Router>
);

export default App;
