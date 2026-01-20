import React, { useState } from "react";
import Header from "./Header";
import ProjectList from "./ProjectList";
import AddProjectForm from "./AddProjectForm";
import SearchBar from "./SearchBar";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([
    { name: "Portfolio SPA", description: "A React SPA portfolio project", link: "" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([project, ...projects]);
  };

  const filteredProjects = projects.filter((proj) =>
    proj.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />
      <AddProjectForm addProject={addProject} />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default App;
