import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Home.css';

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', name: 'Home' },
    { 
      path: '/Product', 
      name: 'Products',
      dropdown: [
        { path: '/Product/Insert', name: 'Insert Product' },
        { path: '/Product/Display', name: 'View Stored Products' },
        { path: '/Report', name: 'Report' }
      ]
    },
    { 
      path: '/Inventory', 
      name: 'Inventory',
      dropdown: [
        { path: '/Inventory', name: 'Insert Inventory' },
        { path: '/Display_Inventory', name: 'View Inventory' },
        { path: '/Report', name: 'Report' }
      ]
    },
    { 
      path: '/Category', 
      name: 'Category',
      dropdown: [
        { path: '/Category', name: 'Insert Category' },
        { path: '/Display_Category', name: 'View Category' },
        { path: '/Report', name: 'Report' }
      ]
    },
    { path: '/about', name: 'About Us' },
    { path: '/insights', name: 'Insights' },
    { path: '/contact', name: 'Contact' },
  ];

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <div className="musoni-container">
      {/* Background Image with Overlay */}
      <div className="background-overlay"></div>
      <div className="background-image"></div>
      
      {/* Premium Navigation */}
      <header className={`musoni-header ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="header-container">
          <div className="logo-container">
            <Link to="/" className="musoni-logo">
              <span className="logo-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7L12 12L21 7L12 2Z" fill="white"/>
                  <path d="M3 12L12 17L21 12" stroke="white" strokeWidth="2"/>
                  <path d="M3 17L12 22L21 17" stroke="white" strokeWidth="2"/>
                </svg>
              </span>
              <span className="logo-text">Musoni Ltd</span>
            </Link>
          </div>
          
          <button 
            className={`hamburger ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <nav className={`main-nav ${isMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">
              {navLinks.map((link, index) => (
                <li 
                  key={link.path} 
                  className={`nav-item ${link.dropdown ? 'has-dropdown' : ''}`}
                  onMouseEnter={() => link.dropdown && setActiveDropdown(index)}
                  onMouseLeave={() => link.dropdown && setActiveDropdown(null)}
                >
                  <div className="nav-link-wrapper">
                    <Link
                      to={link.path}
                      className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                      onClick={() => {
                        setIsMenuOpen(false);
                        if (!link.dropdown) setActiveDropdown(null);
                      }}
                    >
                      {link.name}
                      {link.dropdown && (
                        <span className="dropdown-chevron">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2"/>
                          </svg>
                        </span>
                      )}
                    </Link>
                    {link.dropdown && (
                      <div className={`dropdown-menu ${activeDropdown === index ? 'open' : ''}`}>
                        {link.dropdown.map(dropItem => (
                          <Link
                            key={dropItem.path}
                            to={dropItem.path}
                            className="dropdown-item"
                            onClick={() => {
                              setIsMenuOpen(false);
                              setActiveDropdown(null);
                            }}
                          >
                            {dropItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            
            <div className="nav-cta">
              <Link to="/contact" className="cta-button">
                <span>Get Started</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="musoni-hero">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">Innovative Solutions</span>
            <span className="title-line">for a Digital Future</span>
          </h1>
          <p className="hero-subtitle">
            Jacques Ltd delivers cutting-edge technology solutions to transform your business
          </p>
          <div className="hero-buttons">
            <Link to="/solutions" className="primary-button">
              <span>Explore Solutions</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </Link>
            <Link to="/contact" className="secondary-button">
              <span>Request Demo</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 16V12H8" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </Link>
          </div>
        </div>
        
        <div className="hero-image">
          <div className="image-placeholder"> <img src="https://cdn-icons-png.flaticon.com/512/2921/2921847.png" alt="Hero" /></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="musoni-footer">
        <div className="footer-container">
          <div className="footer-main">
            <div className="footer-logo">
              <span className="logo-icon">M</span>
              <span className="logo-text">Musoni Ltd</span>
            </div>
            <p className="footer-description">
              Transforming businesses through innovative technology solutions since 2015.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 4.01C21 4.5 20.02 4.69 19 5C17.879 3.735 16.217 3.665 14 5C12.326 5.977 11.572 7.948 12 10C9.647 9.762 7.46 8.52 6 6C6 6 2 13 9 16C7.128 17.247 5 17.5 3 16.5C6 18 9.5 18 13 16C13 18 14 20 16 20C17 20 19 19 20 17.5C21 16 22 14.5 22 13V4.01Z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M6 9H2V21H6V9Z" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-links">
            <div className="link-column">
              <h4>Company</h4>
              <Link to="/about">About Us</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/leadership">Leadership</Link>
              <Link to="/newsroom">Newsroom</Link>
            </div>
            <div className="link-column">
              <h4>Solutions</h4>
              <Link to="/solutions/finance">Financial Services</Link>
              <Link to="/solutions/healthcare">Healthcare</Link>
              <Link to="/solutions/retail">Retail</Link>
              <Link to="/solutions/education">Education</Link>
            </div>
            <div className="link-column">
              <h4>Resources</h4>
              <Link to="/blog">Blog</Link>
              <Link to="/whitepapers">Whitepapers</Link>
              <Link to="/webinars">Webinars</Link>
              <Link to="/case-studies">Case Studies</Link>
            </div>
            <div className="link-column">
              <h4>Connect</h4>
              <Link to="/contact">Contact Us</Link>
              <Link to="/support">Support</Link>
              <Link to="/partners">Partners</Link>
              <Link to="/locations">Locations</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Musoni Ltd. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;