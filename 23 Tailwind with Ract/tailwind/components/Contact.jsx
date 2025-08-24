import React, { useState } from 'react';
import Modal from './Modal';

const Contact = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <h1>Contact form</h1>

      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-600 p-2 rounded-full cursor-pointer text-white"
      >
        Open PopUp
      </button>
      <Modal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        header={'This is Popup'}
        footer={<button onClick={() => setIsOpen(false)}>Close</button>}
      >
        <input type="text" name="" id="" className="border py-1 rounded-full" />
      </Modal>
    </>
  );
};

export default Contact;
