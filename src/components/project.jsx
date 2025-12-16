// components/Projects.js
import React from 'react';

const Projects = ({ openModal }) => {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        <div className="project" onClick={() => openModal('Project 1', 'Rental car.')}>
          <h3>Project 1</h3>
          <p>Click for details.</p>
        </div>
        <div className="project" onClick={() => openModal('Project 2', 'An e-commerce platform using Node.js.')}>
          <h3>Project 2</h3>
          <p>Click for details.</p>
        </div>
        <div className="project" onClick={() => openModal('Project 3', 'A portfolio site with animations.')}>
          <h3>Project 3</h3>
          <p>Click for details.</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;