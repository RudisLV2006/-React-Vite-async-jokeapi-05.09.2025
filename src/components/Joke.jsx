import React, { useState, useEffect } from "react";

function Joke() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((res) => res.json())
      .then((data) => {
        setJoke(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching joke:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!joke) return <div>Failed to load joke.</div>;

  return (
    <div>
      <h3>{joke.setup}</h3>
      <p>{joke.punchline}</p>
    </div>
  );
}

export default Joke;
