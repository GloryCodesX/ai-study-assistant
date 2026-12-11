import { useEffect, useState } from "react";
import { getSummaries } from "../services/api";

function Summaries() {
  const [summaries, setSummaries] = useState([]);

  useEffect(() => {
    const loadSummaries = async () => {
      try {
        const data = await getSummaries();
        setSummaries(data);
      } catch (error) {
        console.error("Failed to load summaries:", error);
      }
    };

    loadSummaries();
  }, []);

  return (
    <div>
      <h1>Summaries</h1>

      {summaries.map((summary) => (
        <div key={summary._id}>
          {summary.title}
        </div>
      ))}
    </div>
  );
}

export default Summaries;
