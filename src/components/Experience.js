import React from 'react';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Project Management Trainee',
      company: 'Excelerate',
      location: 'Remote, United States',
      period: 'Feb 2025 – Apr 2025',
      type: 'Internship',
      responsibilities: [
        'Led a simulated real-world project lifecycle from concept to delivery through a structured 4-week program',
        'Developed comprehensive project schedules, milestones, and Gantt charts to ensure timely execution',
        'Conducted stakeholder analysis, allocated resources, and established communication plans',
        'Tackled team engagement challenges and presented a final project proposal to stakeholders'
      ]
    },
    {
      title: 'Associate IT Consultant',
      company: 'ITC Infotech',
      location: 'Hyderabad, India · Remote',
      period: 'Nov 2023 – Jun 2024',
      type: 'Internship',
      responsibilities: [
        'Gained practical experience in Java, C#, MySQL, HTML, CSS, and JavaScript for software engineering solutions',
        'Applied Agile methodologies and version control practices using Git for collaborative development',
        'Implemented software testing using JUnit, Selenium, and JMeter to ensure code reliability',
        'Enhanced professional communication and teamwork through structured soft skills modules'
      ]
    },
    {
      title: 'Quality Assurance Intern',
      company: 'PERT Smart Home Automation',
      location: 'Hyderabad, India',
      period: 'Jan 2023 – Jun 2023',
      type: 'Internship',
      responsibilities: [
        'Conducted PCBA component testing during manufacturing, ensuring compliance with product standards',
        'Supported process audits to identify inefficiencies and improve production workflows',
        'Collaborated with cross-functional teams to boost production efficiency and reduce product defects'
      ]
    },
    {
      title: 'Founder & Business Developer',
      company: 'Nanamma Ruchulu',
      location: 'Hyderabad, India',
      period: '2022 – 2023',
      type: 'Entrepreneurial',
      responsibilities: [
        'Founded and managed a homemade snack business, driving digital marketing and branding strategies',
        'Launched and optimized an e-commerce sales platform, increasing customer engagement and revenue',
        'Streamlined supply chain operations, enhancing product delivery and customer satisfaction'
      ]
    }
  ];

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle">My career journey and accomplishments</p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>

              <div className="timeline-content">
                <div className="experience-card">
                  <div className="experience-header">
                    <div className="experience-title-group">
                      <h3 className="experience-title">{exp.title}</h3>
                      <div className="experience-type">{exp.type}</div>
                    </div>
                    <div className="company-name">
                      <FaBriefcase className="header-icon" />
                      {exp.company}
                    </div>
                  </div>

                  <div className="experience-meta">
                    <div className="meta-item">
                      <FaCalendar className="meta-icon" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="meta-item">
                      <FaMapMarkerAlt className="meta-icon" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="responsibilities-list">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="responsibility-item">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;


