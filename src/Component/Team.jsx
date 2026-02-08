import React from 'react';
import Footer from './Footer';
import './Dashboard.css';

const Team = () => {
    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Our Team</h1>
            </header>
            <main className="dashboard-content">
                <div className="card-container">
                    <div className="card team-card">
                        <img src="https://scontent.fnbo18-1.fna.fbcdn.net/v/t39.30808-1/558141958_122141380394825691_1062763849378522130_n.jpg?stp=c0.18.540.540a_dst-jpg_s200x200_tt6&_nc_cat=108&ccb=1-7&_nc_sid=e99d92&_nc_ohc=5mx5ZZf6664Q7kNvwE19ZYx&_nc_oc=AdmkkQDWPTkE23omFohKGhRzkMQuQUpOHOidR9BlILUoNWMCa6LqjcXvQZW54Y3O4gs&_nc_zt=24&_nc_ht=scontent.fnbo18-1.fna&_nc_gid=VMz2pV9sOIaSUpf2VBCtqQ&oh=00_AftpxYu528l4UKv6BTgFLkXB1rftQnyr-8hrO99kZ_MqpQ&oe=698D4E2A" alt="Jane Doe" />
                        <div className="card-info">
                            <h3>patrick niyonzima</h3>
                            <p>Lead Botanist</p>
                        </div>
                    </div>
                    <div className="card team-card">
                        <img src="https://scontent.fnbo18-1.fna.fbcdn.net/v/t39.30808-6/605953948_122174761376390157_5360236297239524377_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=86c6b0&_nc_ohc=T47uPpJ4-D4Q7kNvwHXQN9G&_nc_oc=AdkgeqqOf2ww16pL9GHPrsqnKOenFZbO90t3ZAGmDKbGqfCeX3B-Nl5a-qxV8jD9bSE&_nc_zt=23&_nc_ht=scontent.fnbo18-1.fna&_nc_gid=Gu9qTQz8TpogWVhobPWXHw&oh=00_Aft_X0lv8cKCWw_rdgYMVpdnQmIDgwg4ckK7IuA3ZGuXSA&oe=698D6152" alt="John Smith" />
                        <div className="card-info">
                            <h3>adeline uyisabye</h3>
                            <p>Garden Designer</p>
                        </div>
                    </div>
                    <div className="card team-card">
                        <img src="https://scontent.fnbo18-1.fna.fbcdn.net/v/t39.30808-6/471264205_2013366175828581_1973807756537686677_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=2s6cAKKbEFUQ7kNvwGmnFBm&_nc_oc=Adlj7U4OnVBSstle_96RsIBBOfQa10K2a268MqwOCMozeA6rz5T44elP8n0Rl_DPL6s&_nc_zt=23&_nc_ht=scontent.fnbo18-1.fna&_nc_gid=NXGdNZryHtA-rsdfV7N4Lw&oh=00_AfsB1yToeCZ-xX2HXyDZNjIVYFZ-4x4a5woS-0v5qq9e1A&oe=698D6BB2" alt="Alice Green" />
                        <div className="card-info">
                            <h3>yves williams</h3>
                            <p>Sustainability Expert</p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Team;
