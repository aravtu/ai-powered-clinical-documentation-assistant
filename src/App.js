import React from 'react';
import ScribeComponent from './components/ScribeComponent';
import NoteGenerator from './components/NoteGenerator';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>AI-Powered Clinical Documentation Assistant</h1>
      </header>
      <main>
        <section>
          <h2>Ambient Scribing</h2>
          <ScribeComponent />
        </section>
        <section>
          <h2>SOP Note Generation</h2>
          <NoteGenerator />
        </section>
      </main>
    </div>
  );
}

export default App;