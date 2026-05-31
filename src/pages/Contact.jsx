import { useState } from "react";
import "./Contact.css";

function Contact() {

  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    setMessage(
      "✅ Thank you! Your message has been submitted."
    );
  };

  return (
    <div className="contact-page">

      <h1>📞 Contact Us</h1>

      <div className="contact-form">

        <input
          type="text"
          placeholder="Enter Your Name"
        />

        <input
          type="email"
          placeholder="Enter Your Email"
        />

        <textarea
          placeholder="Enter Message"
          rows="5"
        ></textarea>

        <button onClick={handleSubmit}>
          Submit
        </button>

        <p className="success">
          {message}
        </p>

      </div>

    </div>
  );
}

export default Contact;