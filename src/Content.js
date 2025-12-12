import React, { useState } from "react";

const Content = (props) => {

  const [score, setScore] = useState(0);

  const increment = () => {
    setScore(score + 1);
  };

  const decrement = () => {
    if (score > 0) {
      setScore(score - 1);
    }
  };

  return (
    <div className="score-card">
      <h2>{props.team}</h2>

      <h1 className="score">{score}</h1>

      <div className="buttons">
        <button onClick={increment}> + </button>
        <button onClick={decrement}> - </button>
      </div>
    </div>
  );
};

export default Content;
