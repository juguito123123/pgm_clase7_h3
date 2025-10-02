import React from 'react';
import './App.css';
import ModeloLista from './components/ModeloLista'; //contiene la galeria de imagenes de perros


function App() {
  return (
    <div className="App">
      <h1 style={{textAlign: "center", marginTop: 32, color: "#4f8cff"}}>Galería de Imágenes de Perros</h1>
      <ModeloLista />
    </div>
  );
}

export default App;
