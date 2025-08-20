import { useState } from 'react';
import './App.css';
import { FethchData } from './components/FethchData';

function App() {
  const [city, setCity] = useState(null);
  const [submitCity, setSubmitCity] = useState(null);

  const handleCity = () => {
    setCity(submitCity);
  };

  return (
    <>
      <div>
        <input
          type="text"
          className=" border-2 p-2 mx-3 rounded-2xl"
          onChange={(e) => setSubmitCity(e.target.value)}
        />

        <button
          onClick={handleCity}
          className="border-1 m-5 p-2 active:bg-amber-200 rounded-2xl"
        >
          See Weather
        </button>
      </div>
      <FethchData city={city} />
    </>
  );
}

export default App;
