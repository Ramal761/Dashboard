import React, { useState } from "react";
import { MessageCircle, Headphones, Phone, X } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMessages } from "../Context/MessageContext";

const WhatsAppbutton = () => {
  const phoneNumber = "923001234567";
  const message = "Hello! I need help with your service.";
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const { addMessage } = useMessages(); 
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === "/messages") {
    return null;
  }

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addMessage({
      name: formData.name,
      email: formData.email,
      message: formData.message,
      time: new Date().toLocaleString(),
    });

    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
    setIsPopupOpen(false);

    navigate("/messages");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      {isPopupOpen && (
        <div className="absolute bottom-20 right-0 bg-white border border-gray-200 rounded-2xl shadow-2xl p-5 w-[300px] sm:w-[340px]">
          <button
            onClick={() => setIsPopupOpen(false)}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <X size={20} />
          </button>

          <h2 className="text-lg font-semibold text-gray-800 mb-3 text-center">Contact Us</h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              name="message"
              placeholder="Type your message here..."
              value={formData.message}
              onChange={handleChange}
              rows="3"
              required
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 resize-none"
            ></textarea>

            <button
              type="submit"
              className="mt-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-all duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setIsPopupOpen(!isPopupOpen)}
        className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
        title="Customer Support"
      >
        <Headphones size={26} strokeWidth={2.2} />
      </button>

      <button
        onClick={handleWhatsApp}
        className="relative bg-[#25D366] hover:bg-[#1ebe57] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center"
        title="Chat or Call on WhatsApp"
      >
        <MessageCircle size={36} strokeWidth={2.2} />
        <Phone className="absolute" size={16} />
      </button>
    </div>
  );
};

export default WhatsAppbutton;
