// App.js
import React from 'react';
import './App.css';
import Hero from './components/hero';
import Nav from './components/nav';
import About from './components/about';
import Projects from './components/project';
import Skills from './components/skills';
import Contact from './components/contact';
import Footer from './components/footer';
import Modal from './components/model';

function App() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalTitle, setModalTitle] = React.useState('');
  const [modalDesc, setModalDesc] = React.useState('');

  const openModal = (title, desc) => {
    setModalTitle(title);
    setModalDesc(desc);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="App">
      <Hero />
      <Nav />
      <About />
      <Projects openModal={openModal} />
      <Skills />
      <Contact />
      <Footer />
      <Modal 
        isOpen={modalOpen} 
        title={modalTitle} 
        desc={modalDesc} 
        onClose={closeModal} 
      />
    </div>
  );
}

export default App;