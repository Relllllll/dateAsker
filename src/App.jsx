// App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import DateForm from "./components/DateForm"; // your main "Can We Have a Date?" page
import DateConfirmation from "./components/DateConfirmation"; // the form page
import ThankYou from "./components/ThankYou"; // optional end page

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<DateForm />} />
      <Route path="/DateConfirmation" element={<DateConfirmation />} />
      <Route path="/ThankYou" element={<ThankYou />} />
    </Routes>
  );
};

export default App;
