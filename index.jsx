function ContadorBasico() {
  const [numero, setNumero] = React.useState(0);

  function handleClick() {
    setNumero(numero + 1);
  }

  return (
    <div>
      <p>Valor atual: {numero}</p>
      <button onClick={handleClick}>Incrementar</button>
    </div>
  );
}

// App.js
import React from 'react';
import ContadorBasico from './ContadorBasico';

function App() {
  return (
    <div>
      <h1>Meu Contador</h1>
      <ContadorBasico />
    </div>
  );
}



import React, { useState } from 'react';

function InputTexto() {
  const [textoDigitado, setTextoDigitado] = useState("");

  const handleChange = (event) => {
    setTextoDigitado(event.target.value);
  };

  return (
    <div>
      <input 
        type="text" 
        value={textoDigitado} 
        onChange={handleChange} 
        placeholder="Digite algo..." 
      />
      <p>Você digitou: {textoDigitado}</p>
    </div>
  );
}

export default InputTexto;

import React, { useState } from 'react';

function InputTexto() {
  const [textoDigitado, setTextoDigitado] = useState("");

  function handleChange(event) {
    setTextoDigitado(event.target.value);
  }

  return (
    <div>
      <input 
        type="text" 
        value={textoDigitado} 
        onChange={handleChange} 
        placeholder="Digite algo..." 
      />
      <p>Você digitou: {textoDigitado}</p>
    </div>
  );
}

import React, { useState } from 'react';

function ContadorBasico() {
  const [numero, setNumero] = useState(0);

  function handleClick() {
    setNumero(numero + 1);
  }

  return (
    <div>
      <p>Valor atual: {numero}</p>
      <button onClick={handleClick}>Aumentar</button>
    </div>
  );
}

import React, { useState } from 'react';

function InputTexto() {
  const [textoDigitado, setTextoDigitado] = useState("");

  return (
    <div>
      <input 
        type="text" 
        value={textoDigitado} 
        onChange={(event) => setTextoDigitado(event.target.value)} 
        placeholder="Digite algo..."
      />
    </div>
  );
}

import React, { useState } from 'react';

function InputTexto() {
  const [textoDigitado, setTextoDigitado] = useState("");

  function handleChange(event) {
    setTextoDigitado(event.target.value);
  }

  return (
    <div>
      <input 
        type="text" 
        value={textoDigitado} 
        onChange={handleChange} 
        placeholder="Digite algo..."
      />
      <p>Você digitou: {textoDigitado}</p>
    </div>
  );
}

import React from 'react';
import ContadorBasico from './ContadorBasico';
import InputTexto from './InputTexto';

function App() {
  return (
    <div>
      <h1>Meu App</h1>
      <ContadorBasico />
      <InputTexto />
    </div>
  );
}

import React, { useState } from 'react';

function Alternador() {
  const [estaVisivel, setEstaVisivel] = useState(false);

  function handleToggle() {
    setEstaVisivel(!estaVisivel);
  }

  return (
    <div>
      <button onClick={handleToggle}>
        Mostrar/Esconder
      </button>

      {estaVisivel && (
        <p>Agora você está vendo este conteúdo!</p>
      )}
    </div>
  );
}

import React from 'react';
import ContadorBasico from './ContadorBasico';
import InputTexto from './InputTexto';
import Alternador from './Alternador'; // 👈 importe aqui

function App() {
  return (
    <div>
      <h1>Meu App</h1>
      <ContadorBasico />
      <InputTexto />
      <Alternador /> {/* 👈 adicione aqui */}
    </div>
  );
}

import React, { useState } from 'react';

function Alternador() {
  const [estaVisivel, setEstaVisivel] = useState(false);

  function handleToggle() {
    setEstaVisivel(!estaVisivel);
  }

  return (
    <div>
      <button onClick={handleToggle}>Mostrar/Esconder</button>
    </div>
  );
}


import React, { useState } from 'react';

function Alternador() {
  const [estaVisivel, setEstaVisivel] = useState(false);

  function handleToggle() {
    setEstaVisivel(!estaVisivel);
  }

  return (
    <div>
      <button onClick={handleToggle}>Mostrar/Esconder</button>
      {estaVisivel && <p>Olá, eu sou visível!</p>}
    </div>
  );
}









