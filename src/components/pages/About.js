import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { profile } from '../../Data/profile';
import { initializeAnimations } from '../../utils/animations';
import './About.css';

const About = () => {
  const scrollAnimatorRef = useRef(null);

  useEffect(() => {
    document.title = 'About | Kirtan Soni';
    
    // Initialize animations
    scrollAnimatorRef.current = initializeAnimations();

    // Cleanup on unmount
    return () => {
      if (scrollAnimatorRef.current) {
        scrollAnimatorRef.current.disconnect();
      }
    };
  }, []);

  const education = [
    
    {
      year: '2025 - 2027',
      degree: 'MSc IT, LJ University',
      description: 'Currently studying. Expected to finish in 2027.'
    },
    {
      year: '2022 - 2025',
      degree: 'BSc IT, LJ University',
      description: 'Graduated in 2025.'
    }
  ];

  const achievements = [
    {
      title: 'The Security Landscape of Cloud 3.0: From Intelligent Automation to Expanding Attack Surfaces',
      description: 'Research paper, 2026. Compares the security challenges of Cloud 2.0 and Cloud 3.0, including the new risks that AI-driven automation and edge computing bring. Written with Kashyap Chauhan, Deep Solanki and Jigar Gajjar.',
      link: profile.paperLink,
      linkText: 'Read paper'
    },
    {
      title: 'Letter of Appreciation, LJ University',
      description: 'For helping the department prepare, verify and manage examination data in June 2026, including cross-checking academic records and identifying students eligible for the remedial exam.',
      link: profile.letterLink,
      linkText: 'View letter'
    }
  ];

  const skills = {
    ai: ['Python', 'RAG', 'Gemini API', 'Groq API', 'Prompt design', 'Structured output parsing', 'BM25 search', 'TF-IDF', 'scikit-learn'],
    frontend: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Responsive design'],
    backend: ['Node.js', 'Express', 'REST API', 'Authentication systems', 'API Integration'],
    mobile: ['Android Development', 'Kotlin', 'React Native', 'Android Studio', 'Mobile UI/UX', 'Firebase Integration'],
    database: ['MongoDB', 'Firebase', 'Cloud Firestore', 'Real-time Database', 'Database Design']
  };

  return (
    <div className="about-page">
      <div className="container">
        {/* About Me Introduction */}
        <section className="about-intro-section scroll-fade-in">
          <div className="section-label animate-fade-in-up">ABOUT ME</div>
          <h2 className="section-title text-gradient-hover scroll-slide-left">Software developer, most interested in AI engineering</h2>
          
          <div className="intro-content-centered stagger-container">
            <p className="intro-paragraph-centered stagger-item">
              I'm <strong>Kirtan Soni</strong>, an MSc IT student at LJ University. I build Android and web apps,
              and I'm looking for software roles, with a preference for AI engineering.
            </p>
            <p className="intro-paragraph-centered stagger-item">
              The project I've spent the most time on is Schedulix, an Android app that builds college timetables.
              I wrote its scheduling engine from scratch. Gemini only ranks changes the engine has already checked,
              so the AI never decides whether a change is valid.
            </p>
            <p className="intro-paragraph-centered stagger-item">
              In a team project called NyayaSimplify, I built an AI chat that answers questions about a rental
              agreement and shows which clauses it used. I've also worked in teams on a scam message detector,
              a health records app, a company management system and a music streaming app.
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className="about-section skills-section scroll-fade-in">
          <div className="section-label animate-fade-in-up">SKILLS & EXPERTISE</div>
          <h2 className="section-title text-gradient-hover scroll-slide-left">What I work with</h2>
          <p className="section-subtitle scroll-slide-right">Languages, frameworks and tools I've used in my projects</p>
          
          <div className="skills-categories stagger-container">
            <div className="skill-category stagger-item card-hover-effect">
              <h3 className="skill-category-title">AI</h3>
              <div className="skill-tags">
                {skills.ai.map((skill, index) => (
                  <span key={index} className="skill-tag hover-scale">{skill}</span>
                ))}
              </div>
            </div>

            <div className="skill-category stagger-item card-hover-effect">
              <h3 className="skill-category-title">Frontend and Product UI</h3>
              <div className="skill-tags">
                {skills.frontend.map((skill, index) => (
                  <span key={index} className="skill-tag hover-scale">{skill}</span>
                ))}
              </div>
            </div>

            <div className="skill-category stagger-item card-hover-effect">
              <h3 className="skill-category-title">Backend and APIs</h3>
              <div className="skill-tags">
                {skills.backend.map((skill, index) => (
                  <span key={index} className="skill-tag hover-scale">{skill}</span>
                ))}
              </div>
            </div>

            <div className="skill-category stagger-item card-hover-effect">
              <h3 className="skill-category-title">Mobile App Development</h3>
              <div className="skill-tags">
                {skills.mobile.map((skill, index) => (
                  <span key={index} className="skill-tag hover-scale">{skill}</span>
                ))}
              </div>
            </div>

            <div className="skill-category stagger-item card-hover-effect">
              <h3 className="skill-category-title">Database & Cloud Integration</h3>
              <div className="skill-tags">
                {skills.database.map((skill, index) => (
                  <span key={index} className="skill-tag hover-scale">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="about-section education-section">
          <div className="section-label">EDUCATION</div>
          <h2 className="section-title">Academic foundation</h2>
          
          <div className="education-grid">
            {education.map((edu, index) => (
              <div key={index} className="education-card">
                <div className="education-year">{edu.year}</div>
                <h3 className="education-degree">{edu.degree}</h3>
                <p className="education-description">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recognition Section */}
        <section className="about-section recognition-section">
          <div className="section-label">RECOGNITION</div>
          <h2 className="section-title">Achievements and contributions</h2>
          
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
                {achievement.link && (
                  <a href={achievement.link} target="_blank" rel="noopener noreferrer" className="achievement-link">
                    {achievement.linkText} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="about-cta scroll-scale-in">
          <div className="cta-content">
            <h2 className="cta-title">Want to talk about a role or a project?</h2>
            <p className="cta-subtitle">Send me a message, or find me on GitHub and LinkedIn below.</p>
            <Link to="/contact" className="btn btn-primary btn-lg hover-lift btn-animated">
              Contact Me →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
