import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ScribeComponent = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');

  useEffect(() => {
    if (inputText) {
      generateDocumentation();
    }
  }, [inputText]);

  const generateDocumentation = async () => {
    try {
      const response = await axios.post('/api/generate', { text: inputText });
      setOutputText(response.data.documentation);
    } catch (error) {
      console.error('Error generating documentation:', error);
    }
  };

  return (
    <div className="scribe-component">
      <h1>AI-Powered Clinical Documentation Assistant</h1>
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter patient notes..."
      />
      <button onClick={() => generateDocumentation()}>Generate Documentation</button>
      {outputText && (
        <div className="output">
          <h2>Generated Documentation:</h2>
          <pre>{outputText}</pre>
        </div>
      )}
    </div>
  );
};

export default ScribeComponent;