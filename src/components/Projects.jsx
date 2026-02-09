import React from 'react';
import './Projects.css';

const projects = [
    {
        title: 'Face Recognition System using Python and ML',
        desc: 'Developed a secure and efficient face recognition system for student login and attendance using Python and Machine Learning.',
        tags: ['Python'],
        link: '#',
        github: 'https://github.com/CodeByMaha/FaceRecognitionSystem.git'
    },
    {
        title: 'Coin Toss Web App',
        desc: 'Built a responsive coin toss simulator using HTML, CSS, Tailwind CSS, and JavaScript. The app uses JavaScript logic to display random outcomes (Heads or Tails) with smooth visual animations. This project improved my skills in front-end design using Tailwind CSS.',
        tags: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
        link: '#',
        github: 'https://github.com/CodeByMaha/FaceRecognitionSystem.git'
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">My Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div className="project-card fade-in" key={index}>
                            <div className="project-img">
                                <div className="project-img-placeholder">Project {index + 1}</div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.desc}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, i) => (
                                        <span className="tag" key={i}>{tag}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.github} className="link-btn">GitHub</a>
                                    <a href={project.link} className="link-btn">Live Demo</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
