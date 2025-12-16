// components/Contact.js
import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission, e.g., send to server or log
    console.log(formData);
    alert('Form submitted!');
  };

  return (
    <section id="contact" className="cont">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name:</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required /><br /><br />
        
        <label htmlFor="email">Email Address:</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required /><br /><br />
        
        <label htmlFor="message">Message:</label><br />
        <textarea id="message" name="message" rows="5" cols="30" value={formData.message} onChange={handleChange} required></textarea><br /><br />
        
        <button type="submit">Submit</button>
      </form>
    </section>
  );
};

export default Contact;