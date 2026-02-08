import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import './Dashboard.css';

function Dashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    // Perform any logout logic here
    navigate('/');
  };

  const navigateTo = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <span className="menu-icon" onClick={toggleMenu}>☰</span>
        <h1>Welcome to Garden admin page</h1>
      </header>

      {isMenuOpen && <div className="overlay" onClick={toggleMenu}></div>}

      <nav className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-nav">
          <div className="nav-item" onClick={() => navigateTo('/dashboard')}>Home</div>
          <div className="nav-item" onClick={() => navigateTo('/about')}>About us</div>
          <div className="nav-item" onClick={() => navigateTo('/team')}>Team</div>
          <div className="nav-item logout" onClick={handleLogout}>Logout</div>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="card-container">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=300&h=200&fit=crop" alt="Garden 1" />
            <div className="card-info">
              <h3>Urban Garden</h3>
              <p>Sustainable gardening in the heart of the city.</p>
            </div>
          </div>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=300&h=200&fit=crop" alt="Garden 2" />
            <div className="card-info">
              <h3>Flower Collection</h3>
              <p>Seasonal blooms and rare botanical species.</p>
            </div>
          </div>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=300&h=200&fit=crop" alt="Garden 3" />
            <div className="card-info">
              <h3>Greenhouse</h3>
              <p>Optimized environments for tropical plant growth.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;
