import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBoxes, FaChartLine, FaMoneyBillWave, FaStore, FaFileAlt, FaBars, FaChartBar, FaDollarSign, FaClipboardList } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Offcanvas, Nav } from 'react-bootstrap';
import UserMenu from './UserMenu';
import UserProfile from './UserProfile';

// Import your video file (assuming it's named 'background.mp4' in the same folder)
import backgroundVideo from './background.mp4';

function Home() {
    const [user, setUser] = useState(null);
    const [showSidebar, setShowSidebar] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const loggedInUser = localStorage.getItem('user');
        if (!loggedInUser) {
            navigate('/');
        } else {
            setUser(JSON.parse(loggedInUser));
        }
    }, [navigate]);

    const getProfileImage = () => {
        if (!user?.profile_image) return null;
        if (user.profile_image.startsWith('http')) {
            return user.profile_image;
        }
        const imagePath = user.profile_image.startsWith('/uploads')
            ? user.profile_image
            : `/uploads/${user.profile_image}`;
        return `http://localhost:8071${imagePath}`;
    };

    const handleCloseSidebar = () => setShowSidebar(false);
    const handleShowSidebar = () => setShowSidebar(true);

    const handleShowProfile = () => setShowProfile(true);
    const handleHideProfile = () => setShowProfile(false);

    if (!user) {
        return null;
    }

    const navItems = [
        { path: "/Insert", name: "Products", icon: <FaBoxes size={24} />, miniIcon: <FaBoxes size={16} /> },
        { path: "/Sales", name: "Sales", icon: <FaChartLine size={24} />, miniIcon: <FaChartBar size={16} /> },
        { path: "/Expenses", name: "Expenses", icon: <FaMoneyBillWave size={24} />, miniIcon: <FaDollarSign size={16} /> },
        { path: "/FinalReport", name: "Reports", icon: <FaFileAlt size={24} />, miniIcon: <FaClipboardList size={16} /> }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 10
            }
        },
        hover: {
            scale: 1.05,
            transition: { duration: 0.2 }
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            position: 'relative',
            paddingLeft: '80px',
            overflow: 'hidden'
        }}>
            {/* Background Video */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                overflow: 'hidden'
            }}>
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    style={{
                        objectFit: 'cover',
                        width: '100%',
                        height: '100%',
                    }}
                >
                    <source src={backgroundVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            {/* Mini Sidebar Icons */}
            {!showProfile && (
                <div style={{
                    position: 'fixed',
                    left: 0,
                    top: 0,
                    height: '100vh',
                    width: '60px',
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    borderRight: '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                    zIndex: 100,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    paddingTop: '20px'
                }}>
                    <button
                        onClick={handleShowSidebar}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'white',
                            fontSize: '20px',
                            cursor: 'pointer',
                            marginBottom: '30px'
                        }}
                    >
                        <FaBars />
                    </button>
                    {navItems.map((item, index) => (
                        <Link
                            to={item.path}
                            key={index}
                            style={{
                                color: 'white',
                                padding: '15px 0',
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'center',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'transparent';
                            }}
                            title={item.name}
                        >
                            {item.miniIcon}
                        </Link>
                    ))}
                </div>
            )}

            {/* Full Sidebar */}
            {!showProfile && (
                <Offcanvas
                    show={showSidebar}
                    onHide={handleCloseSidebar}
                    style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        borderRight: '1px solid rgba(255, 255, 255, 0.3)',
                        boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'
                    }}
                >
                    <Offcanvas.Header
                        closeButton
                        style={{
                            borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
                            color: 'white'
                        }}
                    >
                        <Offcanvas.Title>Menu</Offcanvas.Title>
                    </Offcanvas.Header>
                    <Offcanvas.Body>
                        <Nav className="flex-column">
                            {navItems.map((item, index) => (
                                <Nav.Link
                                    as={Link}
                                    to={item.path}
                                    key={index}
                                    style={{
                                        color: 'white',
                                        padding: '12px 15px',
                                        margin: '5px 0',
                                        borderRadius: '5px',
                                        transition: 'all 0.3s ease',
                                        display: 'flex',
                                        alignItems: 'center'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                                        e.currentTarget.style.transform = 'translateX(5px)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}
                                >
                                    <span style={{ marginRight: '10px' }}>{item.icon}</span>
                                    {item.name}
                                </Nav.Link>
                            ))}
                        </Nav>
                    </Offcanvas.Body>
                </Offcanvas>
            )}

            {/* UserMenu with profile click handler */}
            <UserMenu
                username={user.UserName}
                profileImage={getProfileImage()}
                onProfileClick={handleShowProfile}
                style={{ position: 'fixed', top: '10px', right: '20px', zIndex: 100 }}
            />

            {/* Main content container with padding to account for header */}
            <div style={{ paddingTop: '80px' }}>
                {/* Show profile only if requested */}
                {showProfile ? (
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        minHeight: '80vh'
                    }}>
                        <UserProfile />
                        <button
                            className="btn btn-secondary mt-4"
                            onClick={handleHideProfile}
                        >
                            Close Profile
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Main content hidden when profile is shown */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            style={{
                                textAlign: 'center',
                                marginBottom: '3rem',
                                color: 'white',
                                textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                                paddingTop: '50px'
                            }}
                        >
                            <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                                <FaStore style={{ marginRight: '1rem' }} />
                                Inventory Management System
                            </h1>
                            <p style={{ fontSize: '1.25rem' }}>Manage your products, sales, and expenses in one place</p>
                        </motion.div>

                        <motion.div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                                gap: '1.5rem',
                                justifyContent: 'center',
                                padding: '0 2rem'
                            }}
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {navItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    whileHover="hover"
                                >
                                    <Link to={item.path} style={{ textDecoration: 'none' }}>
                                        <div style={{
                                            background: 'rgba(255, 255, 255, 0.2)',
                                            backdropFilter: 'blur(10px)',
                                            borderRadius: '1rem',
                                            padding: '1.5rem',
                                            height: '100%',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            transition: 'transform 0.3s ease'
                                        }}>
                                            <div style={{
                                                background: 'rgba(255, 255, 255, 0.1)',
                                                padding: '1rem',
                                                borderRadius: '50%',
                                                marginBottom: '1rem'
                                            }}>
                                                <span style={{ color: 'white' }}>
                                                    {item.icon}
                                                </span>
                                            </div>
                                            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>{item.name}</h3>
                                            <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
                                                Click to manage {item.name.toLowerCase()}
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1, duration: 0.5 }}
                            style={{
                                marginTop: '3rem',
                                textAlign: 'center',
                                color: 'white'
                            }}
                        >
                            <p>© {new Date().getFullYear()} Inventory System</p>
                        </motion.div>
                    </>
                )}
            </div>
        </div>
    );
}

export default Home;