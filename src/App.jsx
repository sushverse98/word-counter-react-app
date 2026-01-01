import React, { useState } from "react";
import "./Wordcounter.css";

function App() {

  const [text, setText] = useState("");
  const [characterCount, setCharacterCount] = useState(0);
  const [sentenceCount, setSentenceCount] = useState(0);

  const handleTextChange = (e) => {
    const inputText = e.target.value
    setText(inputText)

    //calculate character
    const characters = inputText.replace(/\s+/g, '')
    setCharacterCount(characters.length)

    //calculate sentence
    const sentences = inputText.trim().split(/[.!?](\s|$)/).filter(sentence => sentence.trim().length > 0)
    setSentenceCount(sentences.length)
  }

  const resetCounter = () => {
    setText("")
    setCharacterCount(0)
    setSentenceCount(0)
  }

  return (
    <div className="Container">
      <div className="Container_middle">
        <div className="right">
          <textarea
            className="text-input"
            rows="6"
            placeholder="Type or paste your text here..."
            value={text} 
            onChange={handleTextChange}
          />
          <div className="button_div" onClick={resetCounter}>
            <button className="button-65">Delete</button>
          </div>
        </div>
        <div className="left">
          <div className="Counter_middle_para">
            <h1>Results</h1>
          </div>
          <div className="flex-container">
            <div>
              <p>
                <strong>Characters:</strong>
                {characterCount}
              </p>
            </div>
            <div>
              <p>
                <strong>Sentences:</strong>
                {sentenceCount}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
