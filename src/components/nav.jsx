// components/Nav.js
import React from 'react';

const Nav = () => {
  const handleClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav>
      <a href="#about" onClick={(e) => handleClick(e, '#about')}>About</a>
      <a href="#projects" onClick={(e) => handleClick(e, '#projects')}>Projects</a>
      <a href="#skills" onClick={(e) => handleClick(e, '#skills')}>Skills</a>
      <a href="#contact" onClick={(e) => handleClick(e, '#contact')}>Contact</a>
    </nav>
  );
};

export default Nav;