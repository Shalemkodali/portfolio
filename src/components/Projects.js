import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Data Analytics Dashboard',
      description: 'Built an interactive Tableau dashboard to analyze sales and customer behavior patterns. Cleaned and transformed large datasets using Python (Pandas) and extracted data using SQL.',
      technologies: ['Tableau', 'Python', 'Pandas', 'SQL'],
      achievements: [
        'Delivered insights that supported strategic decision-making in pricing and customer engagement',
        'Processed and analyzed datasets with 10,000+ records',
        'Created 15+ interactive visualizations'
      ],
      category: 'Data Analytics'
    },
    {
      title: 'E-Commerce Platform (MERN Stack)',
      description: 'Developed a full-stack e-commerce web application using MongoDB, Express.js, React.js, and Node.js with complete shopping functionality.',
      technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux'],
      achievements: [
        'Integrated authentication, search, shopping cart, and order management functionalities',
        'Optimized performance and designed a responsive UI/UX for improved user experience',
        'Implemented secure payment processing integration'
      ],
      category: 'Full-Stack Development',
      github: 'https://github.com/Shalemkodali',
      demo: 'https://github.com/Shalemkodali'
    },
    {
      title: 'Sales Forecasting Model',
      description: 'Developed a machine learning model to predict future sales trends using historical data and various regression techniques.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Seaborn'],
      achievements: [
        'Achieved 85% accuracy in sales predictions',
        'Identified key factors influencing sales performance',
        'Created comprehensive data visualizations'
      ],
      category: 'Data Science'
    },
    {
      title: 'Project Management Dashboard',
      description: 'Created a comprehensive project management tool with task tracking, Gantt charts, resource allocation, and team collaboration features.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Chart.js'],
      achievements: [
        'Implemented real-time collaboration features',
        'Designed intuitive drag-and-drop interface',
        'Integrated calendar and notification system'
      ],
      category: 'Project Management'
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Showcasing my recent work and achievements</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-category-badge">{project.category}</div>
              
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="project-achievements">
                <h4 className="achievements-heading">Key Achievements:</h4>
                <ul className="achievements-list">
                  {project.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="achievement-item">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

              {(project.github || project.demo) && (
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                      <FaGithub /> Code
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;


