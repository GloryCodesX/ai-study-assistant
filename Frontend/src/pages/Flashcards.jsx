
import { useEffect, useState } from "react";
import Flashcard from "../components/Flashcard.jsx";
import { getFlashcards } from "../services/api";
import "./Flashcards.css";

function Flashcards() {

  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadFlashcards() {

      try {

        const data = await getFlashcards();

        setFlashcards(data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }
    }

    loadFlashcards();

  }, []);

  if (loading) {
    return <p>Loading flashcards...</p>;
  }

  return (
    <div className="page">

      <h1>Flashcards</h1>

      {flashcards.length === 0 ? (

        <p>
          No flashcards available yet.
        </p>

      ) : (

        <div className="flashcard-grid">

          {flashcards.map((card) => (

            <Flashcard
              key={card.id}
              question={card.question}
              answer={card.answer}
            />

          ))}

        </div>

      )}

    </div>
  );
}

export default Flashcards;

