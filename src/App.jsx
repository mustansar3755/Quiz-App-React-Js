import { useRef, useState } from "react";
import "./App.css";
import { quizQuestions } from "./assets/data";
const App = () => {
  let [index, setIndex] = useState(0);
  const [questions, setQuestion] = useState(quizQuestions[index]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let options_array = [option1, option2, option3, option4];

  const nextQuestion = () => {
    if (lock === true) {
      if (index === quizQuestions.length - 1) {
        setResult(true);
        return 0;
      }
      setIndex(++index);
      // setScore(pre=>pre+1);
      setLock(false);
      setQuestion(quizQuestions[index]);
      options_array.map((option) => {
        option.current.classList.remove("right");
        option.current.classList.remove("wrong");
      });
    }
  };
  const checkAnswer = (e, ans) => {
    if (lock === false) {
      if (questions.answer === ans) {
        e.target.classList.add("right");
        setLock(true);
        setScore((pre) => pre + 1);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
        options_array[questions.answer - 1].current.classList.add("right");
      }
    }
  };

  const reset =()=>{
    setIndex(0);
    setQuestion(quizQuestions[0]);
    setScore(0)
    setResult(false)
    setLock(false)
  }
  return (
    <div className="container">
      <h1>Quiz App</h1>
      {result ? (
        <>
          {" "}
          <p className="output">
            {" "}
            !Let's See Your Score:
          </p>
        </>
      ) : (
        <>
          {" "}
          <p className="notice">
            {" "}
            ! Please Read Questions CareFully and also select answer carefully
            because you can't change after selecting one option
          </p>
        </>
      )}

      <hr />
      {result ? (
        <>
        <h3>Your Score is :{score} out off {quizQuestions.length}</h3>
        <button onClick={reset} className="resetBtn">Reset</button>
        </>
      ) : (
        <>
          <div className="wrapper">
            <h2>
              {index + 1}.{questions.question}
            </h2>

            <ul>
              <li
                ref={option1}
                onClick={(e) => {
                  checkAnswer(e, 1);
                }}
              >
                {questions.options[0]}
              </li>
              <li
                ref={option2}
                onClick={(e) => {
                  checkAnswer(e, 2);
                }}
              >
                {questions.options[1]}
              </li>
              <li
                ref={option3}
                onClick={(e) => {
                  checkAnswer(e, 3);
                }}
              >
                {questions.options[2]}
              </li>
              <li
                ref={option4}
                onClick={(e) => {
                  checkAnswer(e, 4);
                }}
              >
                {questions.options[3]}
              </li>
            </ul>
            <button onClick={() => nextQuestion()}>Next</button>
            <div className="result">
              {index + 1} Out of {quizQuestions.length}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
