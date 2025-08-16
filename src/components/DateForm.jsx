import React, { useRef, useState, useEffect } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom"; // Add this

const phrases = [
  "Can We Have a Date?",
  "Just One Date",
  "How About Coffee and Tea?",
  "Just Once Pleaseee",
  "How About Dinner Date?",
  "Pretty Please?",
  "Even for a short time?",
  "2 Hours?",
  "1 Hour?",
  "30 Minutes?",
  "🥲",
  "🥹",
];

const DateForm = () => {
  const navigate = useNavigate();
  const outerRef = useRef(null);
  const noButtonRef = useRef(null);
  const yesButtonRef = useRef(null);

  const [noButtonPosition, setNoButtonPosition] = useState({ top: 0, left: 0 });
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    if (!outerRef.current || !noButtonRef.current || !yesButtonRef.current) return;

    const outerRect = outerRef.current.getBoundingClientRect();
    const yesRect = yesButtonRef.current.getBoundingClientRect();

    const top = yesRect.top - outerRect.top;
    const left = yesRect.right - outerRect.left + 10;

    setNoButtonPosition({ top, left });
  }, []);

  const handleResponse = (answer) => {
    if (answer === "Yes") {
      navigate("/DateConfirmation"); // Go to next page
    } else {
      moveNoButton();
      setPhraseIndex((prevIndex) => {
        if (prevIndex === 0) return 1;
        return prevIndex + 1 > phrases.length - 1 ? 1 : prevIndex + 1;
      });
    }
  };

  const moveNoButton = () => {
    const outer = outerRef.current;
    const button = noButtonRef.current;
    if (!outer || !button) return;

    const maxTop = outer.clientHeight - button.offsetHeight;
    const maxLeft = outer.clientWidth - button.offsetWidth;

    const newTop = Math.random() * maxTop;
    const newLeft = Math.random() * maxLeft;

    setNoButtonPosition({
      top: newTop,
      left: newLeft,
    });
  };

  return (
    <div className="container-box">
      <div className="outer-box" ref={outerRef}>
        <div className="inner-box">
          <h2>{phrases[phraseIndex]}</h2>
          <div className="button-container">
            <button
              type="button"
              className="yes-button"
              ref={yesButtonRef}
              onClick={() => handleResponse("Yes")}
            >
              Yes
            </button>
          </div>
        </div>

        <button
          type="button"
          className="no-button"
          ref={noButtonRef}
          style={{
            position: "absolute",
            top: noButtonPosition.top,
            left: noButtonPosition.left,
          }}
          onClick={() => handleResponse("No")}
        >
          No
        </button>
      </div>
    </div>
  );
};

export default DateForm;
