import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  const getQuote = async () => {
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      setQuote(data.quote);
      setAuthor(data.author);
    } catch (error) {
      setQuote("Failed to load quote.");
      setAuthor("");
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  const copyQuote = () => {
    navigator.clipboard.writeText(`${quote} - ${author}`);
    alert("Copied!");
  };

  const tweetQuote = () => {
    const url = `https://twitter.com/intent/tweet?text=${quote} - ${author}`;
    window.open(url, "_blank");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>✨ Quote Generator</h1>

        <p className="quote">"{quote}"</p>
        <p className="author">- {author}</p>

        <div className="buttons">
          <button onClick={getQuote}>New Quote</button>
          <button onClick={copyQuote}>Copy</button>
          <button onClick={tweetQuote}>Tweet</button>
        </div>
      </div>
    </div>
  );
}

export default App;