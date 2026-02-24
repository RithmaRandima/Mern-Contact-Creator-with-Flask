import React, { useEffect, useState } from "react";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentContact, setCurrentContact] = useState(null);

  const fetchContacts = async () => {
    const response = await fetch("http://127.0.0.1:5000/contacts");
    const data = await response.json();
    setContacts(data.contacts);
    console.log(data.contacts);
  };

  const closeModel = () => {
    setIsModalOpen(false);
    setCurrentContact({});
  };

  const openModel = () => {
    if (!isModalOpen) setIsModalOpen(true);
  };

  const openEditModel = (contact) => {
    if (isModalOpen) return;
    setCurrentContact(contact);
    setIsModalOpen(true);
  };

  const onUpdate = () => {
    closeModel();
    fetchContacts();
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div>
      <ContactList
        contacts={contacts}
        updateContact={openEditModel}
        updateCallback={onUpdate}
        openModel={openModel}
      />
      <button onClick={openModel}> Create new Contact</button>
      {isModalOpen && (
        <div className="model">
          <div className="model-classname">
            <span className="close" onClick={closeModel}>
              &times;
            </span>
            <ContactForm
              existingContact={currentContact}
              updateCallback={onUpdate}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
