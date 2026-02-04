import React, { useState } from "react";

const questions = [
  {
    question: "JavaScript code is enclosed within ______ tags.",
    options: ["<link>", "<script>", "<java>", "None"],
    answer: "<script>",
  },
  {
    question: "Which JavaScript value represents infinity?",
    options: ["Overflow", "NaN", "Infinity", "Error"],
    answer: "Infinity",
  },
  {
    question: "Which is NOT considered an error in JavaScript?",
    options: ["Syntax error", "Division by zero", "Missing semicolon", "Missing brackets"],
    answer: "Division by zero",
  },
  {
    question: "Which operator checks strict NOT equality?",
    options: ["!=", "!==", "==", "="],
    answer: "!==",
  },
  {
    question: "Which object gives access to browser console?",
    options: ["console.window", "window.console", "browser.console", "document.console"],
    answer: "window.console",
  },
  {
    question: "Output of console.log('//comments')?",
    options: ["No output", "Error", "//comments", "undefined"],
    answer: "//comments",
  },
  {
    question: "Which symbol separates JavaScript statements?",
    options: [",", ":", ";", "_"],
    answer: ";",
  },
  {
    question: "JavaScript code can be written in:",
    options: ["JS file only", "HTML only", "JS file and HTML", "CSS file"],
    answer: "JS file and HTML",
  },
  {
    question: "Which method displays an alert box?",
    options: ["alertBox()", "alert()", "showAlert()", "msg()"],
    answer: "alert()",
  },
  {
    question: "let variable cannot be ______ but can be ______.",
    options: [
      "redeclared, updated",
      "updated, redeclared",
      "used, updated",
      "None",
    ],
    answer: "redeclared, updated",
  },
  {
    question: "Can const variables be updated?",
    options: ["Yes", "No"],
    answer: "No",
  },
  {
    question: "Hoisting works for:",
    options: ["Variables", "Functions", "Both", "None"],
    answer: "Both",
  },
  {
    question: "Hoisting moves declarations to the:",
    options: ["Bottom", "Middle", "Top", "Right"],
    answer: "Top",
  },
  {
    question: "JavaScript is dynamically typed.",
    options: ["True", "False"],
    answer: "True",
  },
  {
    question: "Output of: var x = 5; x *= 2;",
    options: ["5", "10", "25", "Error"],
    answer: "10",
  },
  {
    question: "Which array method adds elements at the end?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    question: "var is block scoped.",
    options: ["True", "False"],
    answer: "False",
  },
  {
    question: "Which is the correct strict NOT NULL check?",
    options: ["a!=null", "a!==null", "a!null", "a!"],
    answer: "a!==null",
  },
  {
    question: "Which loop executes at least once?",
    options: ["for", "while", "do-while", "for-in"],
    answer: "do-while",
  },
  {
    question: "Default value of an uninitialized variable?",
    options: ["0", "null", "NaN", "undefined"],
    answer: "undefined",
  },
  {
    question: "Exponentiation operator in JavaScript?",
    options: ["^", "pow", "**", "exp"],
    answer: "**",
  },
  {
    question: "Purpose of return statement?",
    options: [
      "Continue execution",
      "Stop function and return value",
      "Stop program",
      "Return only",
    ],
    answer: "Stop function and return value",
  },
  {
    question: "Arrays in JavaScript are written using:",
    options: ["{}", "()", "[]", "<>"],
    answer: "[]",
  },
  {
    question: "Object literal syntax uses:",
    options: ["()", "{}", "[]", "<>"],
    answer: "{}",
  },
  {
    question: "Output of '123' + 123?",
    options: ["246", "123246", "123123", "Error"],
    answer: "123123",
  },
  {
    question: "Event triggered when mouse moves over an element?",
    options: ["onMouseOver", "onMouseOut", "onMouseMove", "onHover"],
    answer: "onMouseOver",
  },
  {
    question: "DOM stands for:",
    options: [
      "Document Object Model",
      "Data Object Model",
      "Document Oriented Model",
      "None",
    ],
    answer: "Document Object Model",
  },
  {
    question: "HTML DOM is a standard programming interface.",
    options: ["True", "False"],
    answer: "True",
  },
  {
    question: "Rest operator (...) is used to:",
    options: [
      "Collect arguments into array",
      "Split arguments",
      "Limit arguments",
      "Delete arguments",
    ],
    answer: "Collect arguments into array",
  },
  {
    question: "map() vs forEach():",
    options: [
      "map() returns new array",
      "forEach() returns array",
      "Both return array",
      "None",
    ],
    answer: "map() returns new array",
  },
];


function QuizzApp() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    setSelectedOption(option);
    setIsAnswered(true);

    if (option === questions[current].answer) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelectedOption(null);
    setIsAnswered(false);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div style={styles.container}>
      <h2>JavaScript Quiz</h2>

      {!showResult ? (
        <>
          <h4>
            Question {current + 1} of {questions.length}
          </h4>

          <p style={styles.question}>{questions[current].question}</p>

          {questions[current].options.map((opt, index) => {
            let bgColor = "#f0f0f0";

            if (isAnswered) {
              if (opt === questions[current].answer) {
                bgColor = "#a8f0a5"; // green
              } else if (opt === selectedOption) {
                bgColor = "#f7a7a7"; // red
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(opt)}
                disabled={isAnswered}
                style={{ ...styles.option, backgroundColor: bgColor }}
              >
                {opt}
              </button>
            );
          })}

          {isAnswered && (
            <button onClick={nextQuestion} style={styles.nextBtn}>
              Next
            </button>
          )}
        </>
      ) : (
        <>
          <h2>🎉 Quiz Completed!</h2>
          <h3>
            Score: {score} / {questions.length}
          </h3>
          <h4>Percentage: {(score / questions.length) * 100}%</h4>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "auto",
    padding: "20px",
    textAlign: "center",
    fontFamily: "Arial",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  question: {
    fontSize: "18px",
    marginBottom: "15px",
  },
  option: {
    display: "block",
    width: "100%",
    padding: "10px",
    margin: "6px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
    cursor: "pointer",
  },
  nextBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    backgroundColor: "#4caf50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default QuizzApp;