import React, { useState, useEffect } from 'react';
import { navbarStyles } from '../assets/dummyStyles';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Award, LogIn, LogOut, Menu, X } from 'lucide-react';
import axios from "axios";

const Navbar = ({ logoSrc }) => {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token") ||
      localStorage.getItem("authToken");
    setLoggedIn(!!token);

    const handler = (e) => setLoggedIn(!!e.detail.user);
    window.addEventListener('authChanged', handler);
    return () => window.removeEventListener('authChanged', handler);
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem('authToken');
      localStorage.clear();
    } catch {}
    window.dispatchEvent(new CustomEvent('authChanged', { detail: { user: null } }));
    navigate('/login');
  };

  return (
    <nav className={navbarStyles.nav}>
      <div
        style={{ backgroundImage: navbarStyles.decorativePatternBackground }}
        className={navbarStyles.decorativePattern}
      ></div>

      <div className={navbarStyles.bubble1}></div>
      <div className={navbarStyles.bubble2}></div>
      <div className={navbarStyles.bubble3}></div>

      <div className={navbarStyles.container}>
        <div className={navbarStyles.logoContainer}>
          <Link to="/" className={navbarStyles.logoButton}>
            <div className={navbarStyles.logoInner}>
              <img
                src={
                  logoSrc ||
                  'https://yt3.googleusercontent.com/eD5QJD-9uS--ekQcA-kDTCu1ZO4d7d7BTKLIVH-EySZtDVw3JZcc-bHHDOMvxys92F7rD8Kgfg=s900-c-k-c0x00ffffff-no-rj'
                }
                alt="QuizVerse logo"
                className={navbarStyles.logoImage}
              />
            </div>
          </Link>
        </div>

        <div className={navbarStyles.titleContainer}>
          <div className={navbarStyles.titleBackground}>
            <h1 className={navbarStyles.titleText}>Quiz Verse</h1>
          </div>
        </div>

        <div className={navbarStyles.desktopButtonsContainer}>
          <NavLink to="/result" className={navbarStyles.resultsButton}>
            <Award className={navbarStyles.buttonIcon} /> My Result
          </NavLink>

          {loggedIn ? (
            <button onClick={handleLogout} className={navbarStyles.logoutButton}>
              <LogOut className={navbarStyles.buttonIcon} /> Logout
            </button>
          ) : (
            <NavLink to="/login" className={navbarStyles.loginButton}>
              <LogIn className={navbarStyles.buttonIcon} /> Login
            </NavLink>
          )}
        </div>

        {/* Mobile Menu */}
        <div className={navbarStyles.mobileMenuContainer}>
          <button onClick={() => setMenuOpen((s) => !s)} className={navbarStyles.menuToggleButton}>
            {menuOpen ? (
              <X className={navbarStyles.menuIcon} />
            ) : (
              <Menu className={navbarStyles.menuIcon} />
            )}
          </button>

          {menuOpen && (
            <div className={navbarStyles.mobileMenuPanel}>
              <ul className={navbarStyles.mobileMenuList}>
                <li>
                  <NavLink to="/result" className={navbarStyles.mobileMenuLink} onClick={() => setMenuOpen(false)}>
                    <Award className={navbarStyles.mobileMenuIcon} /> My Result
                  </NavLink>
                </li>
                {loggedIn ? (
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        handleLogout();
                        setMenuOpen(false);
                      }}
                      className={navbarStyles.mobileMenuLink}
                    >
                      <LogOut className={navbarStyles.mobileMenuIcon} /> Logout
                    </button>
                  </li>
                ) : (
                  <li>
                    <NavLink to="/login" className={navbarStyles.mobileMenuLink} onClick={() => setMenuOpen(false)}>
                      <LogIn className={navbarStyles.mobileMenuIcon} /> Login
                    </NavLink>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
      <style>{navbarStyles.animations}</style>
    </nav>
  );
};

export default Navbar;
