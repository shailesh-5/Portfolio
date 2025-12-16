// components/Footer.js
import React, { useEffect } from 'react';

const Footer = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.contact-item').forEach(item => {
      observer.observe(item);
    });
  }, []);

  return (
    <footer>
      <div className="footer-content">
        <h4>Get in Touch</h4>
        <ul className="contact-list">
          <li className="contact-item" style={{ '--delay': 1 }}>
            <a href="mailto:malishailesh485@gmail.com" aria-label="Send email">
              <i className="fas fa-envelope"></i>
              <span>Email: malishailesh485@gmail.com</span>
            </a>
          </li>
          <li className="contact-item" style={{ '--delay': 2 }}>
            <a href="https://www.linkedin.com/in/shailesh-mali-a04a6531a/" target="_blank" rel="noopener" aria-label="Visit LinkedIn profile">
              <i className="fab fa-linkedin"></i>
              <span>LinkedIn: shailesh mali</span>
            </a>
          </li>
          <li className="contact-item" style={{ '--delay': 3 }}>
            <a href="https://github.com/shailesh-5" target="_blank" rel="noopener" aria-label="Visit GitHub profile">
              <i className="fab fa-github"></i>
              <span>GitHub: shailesh-5</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;