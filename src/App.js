import React from 'react';
import './App.css';
import Contador from './Contador';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h2>Contador de Cliques</h2>
      </header>

      <main style={{padding: '1rem'}}>
        <Contador />
      </main>
    </div>
  );
}

export default App;