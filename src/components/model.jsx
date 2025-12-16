// components/Modal.js
import React from 'react';

const Modal = ({ isOpen, title, desc, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal" style={{ display: 'flex' }}>
      <div className="modal-content">
        <span className="close" onClick={onClose}>&times;</span>
        <h2 id="modal-title">{title}</h2>
        <p id="modal-desc">{desc}</p>
      </div>
    </div>
  );
};

export default Modal;