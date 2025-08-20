import { useState, useEffect } from 'react';
import image01 from '../assets/image01.jpg';

const FethchData = ({ city }) => {
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (!city) {
      setData(null);
      return;
    }

    const fether = async () => {
      try {
        const apiKey = 'd29a1bae9f8d6465bb076f64d92b4860';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

        const res = await fetch(url);
        const json = await res.json();

        if (!res.ok) {
          throw new Error('City not found');
        }

        setData(json);
        setErr(null);
      } catch (error) {
        setErr(error.message);
        setData(null);
      }
    };

    fether();
  }, [city]);

  return (
    <>
      {err && (
        <p className=" text-center m-5 text-2xl font-bold text-red-500">
          {err}
        </p>
      )}
      {data && (
        <div
          style={{
            backgroundImage: data ? `url(${image01})` : 'none',
            backgroundSize: 'cover',
            position: 'center',
          }}
          className=" h-screen"
        >
          <p className=" text-center m-5 text-2xl font-bold text-green-500">
            {data?.weather?.[0]?.main} - {data?.weather?.[0]?.description}
          </p>
        </div>
      )}
    </>
  );
};

export { FethchData };
