import React, { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  const callBackend = async () => {
    const response = await fetch('/api/hello');
    const data = await response.text();
    setMessage(data);
  };

  return (
    <div>
      <h1>Frontend</h1>
      <button onClick={callBackend}>Appeler le Backend</button>
      <p>Réponse du backend : {message}</p>
    </div>
  );
}

export default App;
