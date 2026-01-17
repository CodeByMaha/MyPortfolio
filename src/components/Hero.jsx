import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-bg"></div>
            <div className="container hero-content">
                <h3 className="hero-subtitle">Hello, I'm</h3>
                <h1 className="hero-title">Vijaya Mahalakshmi<br />Gannavarapu</h1>
                <p className="hero-description">
                    A passionate developer crafting beautiful and functional digital experiences.
                    Specializing in web technologies and modern user interfaces.
                </p>
                <div className="hero-buttons">
                    <a href="#projects" className="btn btn-primary">View My Work</a>

                </div>
            </div>
        </section>
    );
};

export default Hero;
