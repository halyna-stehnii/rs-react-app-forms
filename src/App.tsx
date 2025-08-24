import { useState } from 'react';
import './App.css';
import Modal from './Modal';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="container">
        <button onClick={() => setIsOpen(true)}>Open Modal Window</button>

        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
          <h2>Modal Content</h2>
          <p>This is a modal window.</p>
        </Modal>
      </div>
    </>
  );
}

export default App;
