import React, { useState, useEffect } from "react";
import android from "./imgages/android.jpg"
import cisco from "./imgages/Cisco.jpg"
import dropBox from "./imgages/Dropbox.png"
import fireFox from "./imgages/Firefox_logo,_2017.png"
import linux from "./imgages/linux.png"
import paypal from "./imgages/paypal.png"
import reddit from "./imgages/reddit.png"
import logo from "../public/180daraga.png"
const themeColors = {
  primary: "#fff", // Dark earthy brown
  secondary: "#9c8052", // Lighter brown/tan
  accent: "#8d0000", // Maroon/Burgundy
  text: "#222", // Creamy white
};

const data = [
    {
      img: android,
      answer: "Android"
    },
    {
      img: linux,
      answer: "Linux"
    },{
      img: paypal,
      answer: "PayPal"
    },{
      img: reddit,
      answer: "Reddit"
    },{
      img: fireFox,
      answer: "FireFox"
    },{
      img: dropBox,
      answer: "Drop Box"
    },{
      img: cisco,
      answer: "Cisco"
    }
  ];

const shuffleArray = (array) => {
  let shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

const App = () => {
  const [shuffledData, setShuffledData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setShuffledData(shuffleArray(data));
  }, []);

  const handleShowAnswer = () => {
    setLoading(true);
    setTimeout(() => {
      setShowAnswer(true);
      setLoading(false);
    }, 1000); 
  };

  const handleNext = () => {
    if (currentIndex < shuffledData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    } else {
      setIsFinished(true);
    }
  };

  const handlePlayAgain = () => {
    setShuffledData(shuffleArray(data));
    setCurrentIndex(0);
    setShowAnswer(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 font-serif ">
        <div className="text-center p-8 rounded-2xl shadow-lg border-2 text-white bg-[#700608]">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Quiz Complete! 📜</h1>
          <p className="text-2xl md:text-3xl mb-8">You've reached the end of your magical journey!</p>
          <button
            onClick={handlePlayAgain}
            className="w-full sm:w-auto px-8 py-3 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 bg-[#222] text-white"
          >
            Start a New Journey ✨
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = shuffledData[currentIndex];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 font-serif text-center" style={{ backgroundColor: themeColors.primary, color: themeColors.text }}>
      <div className="w-full max-w-xl p-8 rounded-2xl shadow-2xl border-2 mb-8" style={{ backgroundColor: themeColors.secondary, borderColor: themeColors.text }}>
        <h1 className="text-3xl md:text-4xl text-white font-bold mb-4">Guess the Company! 🔮</h1>
        <p className="text-lg md:text-xl mb-6">Question {currentIndex + 1} of {data.length}</p>
        <img src={logo} alt="180 Daraga"  className="w-32 absolute top-0 left-2"/>
        {showAnswer ? (
          <div className="flex justify-center items-center h-64 md:h-80 mx-auto mb-8">
            <div className="answer-text px-6 py-4 md:px-12 md:py-6 text-3xl md:text-6xl rounded-2xl shadow-lg font-bold" style={{ backgroundColor: themeColors.text, color: themeColors.primary }}>
              {currentQuestion.answer}
            </div>
          </div>
        ) : loading ? (
          <div className="flex justify-center items-center h-64 md:h-80 mx-auto mb-8 text-2xl md:text-4xl font-extrabold">
            Loading...
          </div>
        ) : (
          <div className="flex justify-center items-center h-64 w-64 md:h-80 md:w-80 mx-auto rounded-xl bg-white shadow-lg border-4 mb-8 transform transition-transform duration-300 hover:scale-105">
            <img
              src={currentQuestion?.img || ''}
              alt="Harry Potter Themed Image"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          {!showAnswer && (
            <button
              onClick={handleShowAnswer}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-lg font-bold text-lg bg-[#700608] text-white transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Show Solution ✨
            </button>
          )}
          {showAnswer && (
            <button
              onClick={handleNext}
              className="w-full sm:w-auto px-6 py-3 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 bg-[#700608] text-white"
            >
              {currentIndex < shuffledData.length - 1 ? "Next Mystery ➡️" : "Finish! 🏆"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
