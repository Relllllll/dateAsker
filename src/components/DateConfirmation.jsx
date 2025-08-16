import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./DateConfirmation.css";
import emailjs from 'emailjs-com';


// Example holiday dates - update these as needed
const holidays = [
  new Date(2025, 7, 22), // August 15, 2025
  new Date(2025, 7, 25),
  new Date(2025, 11, 25), // December 25, 2025
  new Date(2025, 10, 1),
  new Date(2025, 10, 30),
  new Date(2025, 9, 31),
  new Date(2025, 11, 8),
  new Date(2025, 11, 30),
  new Date(2025, 11, 24),
  new Date(2025, 11, 31),
];

// Helper to check if a date is a holiday
const isHoliday = (date) =>
  holidays.some(
    (holiday) =>
      holiday.getDate() === date.getDate() &&
      holiday.getMonth() === date.getMonth() &&
      holiday.getFullYear() === date.getFullYear()
  );

const DateConfirmation = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    nickName: "",
    contactNumber: "",
    email:"",
    date: null,   // will store Date object here
    time: "",
    answer: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Special handler for date picker since it returns Date object
  const handleDateChange = (date) => {
    setFormData((prev) => ({
      ...prev,
      date: date,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    // Send email
    const templateParams = {
      nickName: formData.nickName,
      contactNumber: formData.contactNumber,
      to_email: formData.email,
      date: formData.date?.toLocaleDateString(),
      time: formData.time,
      answer: formData.answer, // user's email
    };
  
    emailjs.send('service_q89fbla', 'template_nao978a', templateParams, 'yFL00SUKTLVEB-wHi')
      .then((result) => {
        console.log('Email sent:', result.text);
        navigate("/ThankYou");
      }, (error) => {
        console.log('Failed to send email:', error.text);
        alert("There was a problem sending your email. Please try again.");
      });
  };
  
  

  // Disable weekends except holidays
  const filterDate = (date) => {
    const day = date.getDay();
    if (isHoliday(date)) {
      return true; // always allow holidays
    }
    // Allow only weekends: Sunday (0) and Saturday (6)
    return day === 0 || day === 6;
  };
  

  return (
    <div className="form-container">
      <h2>Just a Few Questions ❤️</h2>
      <form onSubmit={handleSubmit} className="date-form">
        <label>
          What's your name?
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          A nickname/enderment you want me to call you?
          <input
            type="text"
            name="nickName"
            value={formData.nickName}
            onChange={handleChange}
          />
        </label>

        <label>
          Contact Number?
          <input
            type = "text"
            name="contactNumber"
            value={formData.contactNumber}
            onChange={handleChange}
          />
        </label>
        <label>
          Email Address?
          <input
            type = "text"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        

        <label>
          Pick a date:
          <DatePicker
            selected={formData.date}
            onChange={handleDateChange}
            filterDate={filterDate}
            minDate={new Date()}
            placeholderText="Select a date"
            dateFormat="MMMM d, yyyy"
            required
          />
        </label>

        <label>
          Pick a time:
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Are you saying yes because you want to? 🥺
          <select
            name="answer"
            value={formData.answer}
            onChange={handleChange}
            required
          >
            <option value="">--Choose an answer--</option>
            <option value="Yes, 100%">Yes, 100% 😘</option>
            <option value="Maybe">Maybe 🫣</option>
            <option value="I got cornered">I got cornered 😂</option>
          </select>
        </label>

        <button type="submit">Submit Answers 💌</button>
      </form>
    </div>
  );
};

export default DateConfirmation;
