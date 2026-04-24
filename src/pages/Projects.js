import "./Projects.css";

const projects = [
  {
    title: "mu-app",           // Replace with your project name
    description:
      "A new Flutter project.",
    tech: ["Flutter","Dart","Swift"],    // Replace with your actual tech stack
    github: "https://github.com/niyati-pratt/mu_app",  // Replace with your GitHub link
    live: "",                             // Add live link if you have one, else leave ""
  },
];

function Projects() {
  return (
    <div className="projects-page">
      <div className="projects-header">
        <div className="section-label">PROJECTS</div>
        <h2>Things I've Built</h2>
      </div>

      <div className="projects-list">
        {projects.map((project, i) => (
          <div className="project-card" key={i}>
            <div className="project-number">0{i + 1}</div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((t, j) => (
                  <span className="tech-pill" key={j}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >
                  GitHub →
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="project-btn live"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;