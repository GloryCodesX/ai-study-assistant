
import { useState } from "react";

function Flashcard({ question, answer }) {

  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div
      className="flashcard"
      onClick={() =>
        setShowAnswer(!showAnswer)
      }
    >

      {!showAnswer ? (

        <div>
          <span>Question</span>
          <h2>{question}</h2>
        </div>

      ) : (

        <div>
          <span>Answer</span>
          <p>{answer}</p>
        </div>

      )}

    </div>
  );
}

export default Flashcard;
