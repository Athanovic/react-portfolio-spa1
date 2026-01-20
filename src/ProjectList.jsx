import React from "react";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((proj, index) => (
        <ProjectCard key={index} project={proj} />
      ))}
    </div>
  );
}
