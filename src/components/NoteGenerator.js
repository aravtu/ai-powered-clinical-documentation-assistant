import React, { useState } from 'react';
import axios from 'axios';

const NoteGenerator = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');

  const generateNote = async () => {
    try {
      const response = await axios.post('/api/generate_note', { text: inputText });
      setOutputText(response.data.note);
    } catch (error) {
      console.error('Error generating note:', error);
      setOutputText('Failed to generate note. Please try again.');
    }
  };

  return (
    <div>
      <h1>AI-Powered Clinical Documentation Assistant</h1>
      <textarea
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter patient information here..."
        rows="4"
        cols="50"
      />
      <button onClick={generateNote}>Generate Note</button>
      {outputText && (
        <div>
          <h2>Generated Note:</h2>
          <pre>{outputText}</pre>
        </div>
      )}
    </div>
  );
};

export default NoteGenerator;