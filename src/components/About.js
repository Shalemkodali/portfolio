import React from 'react';
import { FaLightbulb, FaRocket, FaUsers, FaChartLine } from 'react-icons/fa';
import './About.css';

const About = () => {
  const highlights = [
    {
      icon: <FaLightbulb />,
      title: 'Problem Solver',
      description: 'Leveraging data-driven insights to tackle complex business challenges'
    },
    {
      icon: <FaRocket />,
      title: 'Quick Learner',
      description: 'Adapting to new technologies and methodologies with agility'
    },
    {
      icon: <FaUsers />,
      title: 'Team Player',
      description: 'Collaborating effectively across cross-functional teams'
    },
    {
      icon: <FaChartLine />,
      title: 'Results-Driven',
      description: 'Focused on delivering measurable outcomes and value'
    }
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Getting to know me better</p>

        <div className="about-content">
          <div className="about-text">
            <h3 className="about-heading">Professional Summary</h3>
            <p className="about-paragraph">
              I'm a <strong>motivated and results-driven graduate student</strong> pursuing a Master of Science 
              in Information Systems at Saint Louis University. With a strong foundation in data analytics, 
              software development, and project management, I'm passionate about leveraging technology to 
              enhance efficiency, scalability, and decision-making.
            </p>
            <p className="about-paragraph">
              My experience spans across <strong>data analytics</strong> with tools like Tableau and Power BI, 
              <strong> full-stack development</strong> using the MERN stack, and <strong>project management</strong> 
              utilizing Agile methodologies. I've successfully completed internships at leading organizations 
              including Excelerate and ITC Infotech, where I honed my technical and collaborative skills.
            </p>
            <p className="about-paragraph">
              Beyond my technical expertise, I bring an <strong>entrepreneurial mindset</strong> from founding 
              and managing Nanamma Ruchulu, a homemade snack business. This experience taught me valuable lessons 
              in digital marketing, e-commerce optimization, and customer engagement.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <h4 className="stat-number">3+</h4>
                <p className="stat-label">Internships</p>
              </div>
              <div className="stat-item">
                <h4 className="stat-number">10+</h4>
                <p className="stat-label">Projects</p>
              </div>
              <div className="stat-item">
                <h4 className="stat-number">5+</h4>
                <p className="stat-label">Technologies</p>
              </div>
            </div>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">{item.icon}</div>
                <h4 className="highlight-title">{item.title}</h4>
                <p className="highlight-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


