import React from 'react';
import { FaGraduationCap, FaCalendar, FaMapMarkerAlt, FaAward } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const education = [
    {
      degree: 'Master of Science in Information Systems',
      institution: 'Saint Louis University',
      location: 'Saint Louis, MO',
      period: 'Expected Graduation: May 2026',
      status: 'In Progress',
      highlights: [
        'Focus on Data Analytics and Software Development',
        'Relevant Coursework: Database Management, Systems Analysis, Business Intelligence',
        'Active participation in technology and entrepreneurship clubs'
      ]
    },
    {
      degree: 'Bachelor of Technology (STEM Degree)',
      institution: 'Sreyas Institute of Engineering and Technology',
      location: 'Hyderabad, India',
      period: '2019 – 2023',
      status: 'Completed',
      highlights: [
        'Strong foundation in Computer Science and Engineering',
        'Completed projects in Web Development and Data Analytics',
        'Participated in technical workshops and coding competitions'
      ]
    }
  ];

  const certifications = [
    'Agile Project Management',
    'AWS Cloud Practitioner',
    'Data Analytics with Tableau',
    'Full Stack Web Development'
  ];

  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">Academic background and continuous learning</p>

        <div className="education-content">
          <div className="education-list">
            {education.map((edu, index) => (
              <div key={index} className="education-card">
                <div className="education-icon">
                  <FaGraduationCap />
                </div>

                <div className="education-details">
                  <div className="education-header">
                    <div>
                      <h3 className="education-degree">{edu.degree}</h3>
                      <h4 className="education-institution">{edu.institution}</h4>
                    </div>
                    <div className={`education-status ${edu.status.toLowerCase().replace(' ', '-')}`}>
                      {edu.status}
                    </div>
                  </div>

                  <div className="education-meta">
                    <div className="meta-item">
                      <FaCalendar className="meta-icon" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="meta-item">
                      <FaMapMarkerAlt className="meta-icon" />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <ul className="highlights-list">
                    {edu.highlights.map((highlight, hlIndex) => (
                      <li key={hlIndex} className="highlight-item">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="certifications-section">
            <div className="certifications-card">
              <div className="certifications-header">
                <FaAward className="cert-icon" />
                <h3 className="certifications-title">Certifications & Training</h3>
              </div>

              <div className="certifications-grid">
                {certifications.map((cert, index) => (
                  <div key={index} className="certification-item">
                    <div className="cert-badge">
                      <FaAward />
                    </div>
                    <span>{cert}</span>
                  </div>
                ))}
              </div>

              <div className="learning-commitment">
                <p>
                  Committed to continuous learning and staying updated with the latest 
                  technologies and industry best practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;


