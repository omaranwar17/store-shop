import React, { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../../components/LanguageSwitcher';


const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ||
      (window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    // ensure i18n direction handling in case language was changed elsewhere
    if (i18n.language) {
      document.documentElement.dir = i18n.language.startsWith('ar') ? 'rtl' : 'ltr';
      document.documentElement.lang = i18n.language;
    }
  }, [i18n.language]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <nav className="app-nav">
      <div className="nav-inner">
        <div className="brand" role="banner">

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="logo">🔥</span>
            <span className="title">{t('brand')}</span>
          </div>
        </div>

             <button
                    className="hamburger"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                  >
                    ☰
                  </button>

        <div className={`nav-links ${open ? 'open' : ''}`} role="navigation">
          <a className="nav-link" href="home">{t('home')}</a>
          <a className="nav-link" href="about">{t('about')}</a>
          
          <a className="nav-link" href="contact">{t('contact')}</a>
          <a className="nav-link" href="cart">{t('cart')}</a>

          <a className="nav-link" href="product">{t('product')}</a>
        </div>






{/* insert language switcher */}
<div style={{ display: "flex", alignItems: "center", gap: 2 }}>
    <LanguageSwitcher />



    <button
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <i className="fas fa-sun"></i> // يظهر الشمس للضغط على Light
      ) : (
        <i className="fas fa-moon"></i> // يظهر القمر للضغط على Dark
      )}
    </button>
    </div>
      </div>
    </nav>
  );
};

export default Navbar;