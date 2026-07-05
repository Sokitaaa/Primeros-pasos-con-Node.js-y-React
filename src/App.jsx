import { useState } from "react";

function App() {
  // useState: 'contador' guarda el valor, 'setContador' lo actualiza
  const [contador, setContador] = useState(0);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "3rem" }}>
      <h1>Hola Mundo desde React - P3</h1>

      <p>Contador: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Sumar 1</button>
      <button onClick={() => setContador(0)} style={{ marginLeft: "0.5rem" }}>
        Reiniciar
      </button>
    </div>
  );
}

export default App;