import React from 'react';
import './Skills.css';

const skillsData = [
    { name: 'HTML5', icon: '📝' },
    { name: 'CSS3', icon: '🎨' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'Python', icon: '🐍' },
    { name: 'Git', icon: '🔧' },
    { name: 'SQL', icon: '💾' },
];

const Skills = () => {
    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>
                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <div className="skill-card fade-in" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="skill-icon">{skill.icon}</div>
                            <p className="skill-name">{skill.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
