import React from 'react';
import Footer from './Footer';
import './Dashboard.css';

const About = () => {
    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>About Us</h1>
            </header>
            <main className="dashboard-content">
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <h2>Our Mission</h2>
                    <p>We are dedicated to bringing nature closer to urban environments through sustainable gardening and innovative botanical solutions.</p>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default About;
