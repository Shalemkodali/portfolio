import React from 'react';
import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaHtml5, FaCss3Alt, 
  FaJs, FaDatabase, FaAws, FaGitAlt 
} from 'react-icons/fa';
import { 
  SiMongodb, SiMysql, SiTableau, SiPowerbi, SiExpress, 
  SiAzuredevops, SiGooglecloud, SiCsharp 
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Data Analytics',
      skills: [
        { name: 'SQL', icon: <FaDatabase />, level: 90 },
        { name: 'Tableau', icon: <SiTableau />, level: 85 },
        { name: 'Power BI', icon: <SiPowerbi />, level: 85 },
        { name: 'Python', icon: <FaPython />, level: 88 },
      ]
    },
    {
      category: 'Software Development',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 85 },
        { name: 'C#', icon: <SiCsharp />, level: 80 },
        { name: 'Git', icon: <FaGitAlt />, level: 90 },
      ]
    },
    {
      category: 'Web Development',
      skills: [
        { name: 'React.js', icon: <FaReact />, level: 90 },
        { name: 'Node.js', icon: <FaNodeJs />, level: 88 },
        { name: 'Express.js', icon: <SiExpress />, level: 85 },
        { name: 'JavaScript', icon: <FaJs />, level: 92 },
        { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 92 },
      ]
    },
    {
      category: 'Database Management',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 87 },
        { name: 'MySQL', icon: <SiMysql />, level: 85 },
      ]
    },
    {
      category: 'Cloud Platforms',
      skills: [
        { name: 'AWS', icon: <FaAws />, level: 75 },
        { name: 'Azure', icon: <SiAzuredevops />, level: 72 },
        { name: 'Google Cloud', icon: <SiGooglecloud />, level: 70 },
      ]
    }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Technologies and tools I work with</p>

        <div className="skills-container">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="skill-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-card">
                    <div className="skill-icon">{skill.icon}</div>
                    <div className="skill-info">
                      <h4 className="skill-name">{skill.name}</h4>
                      <div className="skill-bar">
                        <div 
                          className="skill-progress"
                          style={{ width: `${skill.level}%` }}
                        >
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="additional-skills">
          <h3 className="additional-title">Additional Competencies</h3>
          <div className="tags-container">
            <span className="skill-tag">Agile</span>
            <span className="skill-tag">Scrum</span>
            <span className="skill-tag">DevOps</span>
            <span className="skill-tag">API Development</span>
            <span className="skill-tag">Project Planning</span>
            <span className="skill-tag">Stakeholder Management</span>
            <span className="skill-tag">Gantt Charts</span>
            <span className="skill-tag">Resource Allocation</span>
            <span className="skill-tag">Pandas</span>
            <span className="skill-tag">NumPy</span>
            <span className="skill-tag">Seaborn</span>
            <span className="skill-tag">JUnit</span>
            <span className="skill-tag">Selenium</span>
            <span className="skill-tag">JMeter</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;


