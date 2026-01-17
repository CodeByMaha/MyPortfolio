import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about">
            <div className="container">
                <h2 className="section-title">About Me</h2>

                <div className="about-content">
                    <div className="about-img fade-in">
                        <img src="/portfolioImage.jpeg" alt="Vijaya Mahalakshmi" />
                    </div>

                    <div className="about-text fade-in">
                        <h3>I'm a Developer based in India.</h3>
                        <p>
                            I have a strong foundation in computer science and a keen eye for design.
                            My journey involves building scalable web applications and exploring new technologies.
                            I love solving complex problems and turning ideas into reality through code.
                        </p>
                        <p>
                            When I'm not coding, you can find me exploring new places, reading tech blogs,
                            or experimenting with new design trends.
                        </p>

                        <div className="stats">
                            <div className="stat-item">
                                <h4>5+</h4>
                                <p>Projects Completed</p>
                            </div>
                            <div className="stat-item">
                                <h4>1+</h4>
                                <p>Years Experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
