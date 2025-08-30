import React, { useState } from 'react'

const Jokerfetch = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);

    const fetchJoke = async ()=>{
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(' https://official-joke-api.appspot.com/random_joke');
            if (!response.ok) {
                throw new Error('Error fetching Joke');
            }
            const data = await response.json();
            setJoke(data);
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    }
  return (
      <>
          <div>
              <h2>Get a Random Joke</h2>
              <button onClick={fetchJoke}>GetRandomJoke</button>
              {loading && <p>Loading...</p>}
              {error && <p style={{ color: 'red' }}>Error:{error}</p>}
              {joke && (
                  <div style={{marginTop:'10px'}}>
                      <p><strong>{joke.setup}</strong></p>
                      <p>{joke.punchline}</p>
                  </div>
              )}
         </div>
      </>
  )
}

export default Jokerfetch