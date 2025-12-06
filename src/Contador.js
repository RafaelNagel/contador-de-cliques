import React, { useState } from 'react';

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount(c => c + 1);
  };

  const resetar = () => {
    setCount(0);
  };

  return (
    <div className="contador">
      <h1>Contador: {count}</h1>
      <div className="contador-actions">
        <button onClick={incrementarContador} className="btn btn-primary">
          Clique aqui
        </button>
        <button onClick={resetar} className="btn btn-outline" style={{marginLeft: '8px'}}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Contador;