import React from "react";

function Contact() {
  return (
    <div className="h-screen flex items-center justify-center bg-white">

      <div className="w-[350px] p-8 bg-white border border-gray-300 rounded-lg shadow-lg text-center">

        <h1 className="text-2xl font-bold mb-6 text-gray-700">
          Contact Us
        </h1>

        <input
          type="text"
          placeholder="Enter Your Name"
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <br /><br />

        <input
          type="tel"
          placeholder="Enter Your Phone Number"
          className="w-full p-2 border border-gray-300 rounded-md"
        />

        <br /><br />

        <textarea
          placeholder="Enter Your Message"
          className="w-full p-2 border border-gray-300 rounded-md h-24"
        ></textarea>

        <br /><br />

        <button className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
          Submit
        </button>

      </div>

    </div>
  );
}

export default Contact;