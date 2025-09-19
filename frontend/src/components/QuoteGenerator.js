import React, { useEffect, useState } from "react";
import axios from "axios";

function QuoteGenerator() {
  const [quote, setQuote] = useState(null);

  const fetchQuote = () => {
    axios.get("http://localhost:5000/api/quote").then((res) => {
      setQuote(res.data);
    });
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  if (!quote) return <div className="card">Loading quote...</div>;

  return (
    <div className="card">
      <h3>💡 Quote</h3>
      <p>"{quote.text}"</p>
      <small>- {quote.author}</small>
      <br />
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}

export default QuoteGenerator;
