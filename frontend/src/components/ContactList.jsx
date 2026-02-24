import React from "react";
import { IoMdContacts } from "react-icons/io";

import bgImg from "../assets/bg-img.png";

const ContactList = ({ contacts, updateContact, updateCallback }) => {
  const onDelete = async (id) => {
    try {
      const options = {
        method: "DELETE",
      };
      const response = await fetch(
        `http://127.0.0.1:5000/delete_contact/${id}`,
        options,
      );
      if (response.status === 200) {
        updateCallback();
      } else {
        console.log("Faild to delete");
      }
    } catch (error) {
      alert(error);
    }
  };

  return (
    <div
      className="relative w-full min-h-screen  bg-cover bg-center "
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="relative p-5">
        <h1 className="text-[40px] font-extrabold capitalize tracking-[3px]">
          contacts.
        </h1>
        <p className="font-extrabold  text-[14px] tracking-[3px]">
          Never lose a number again.
        </p>
        <IoMdContacts className="absolute top-4 left-2 -rotate-20 text-[40px]" />
      </div>

      {contacts.length === 0 ? (
        <div className="w-full h-[75vh] flex justify-center items-center bg-re-300">
          <h1>no contacts here</h1>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.id}>
                <td>{contact.firstName}</td>
                <td>{contact.lastName}</td>
                <td>{contact.email}</td>
                <td>
                  <button onClick={() => updateContact(contact)}>Update</button>
                  <button onClick={() => onDelete(contact.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ContactList;
