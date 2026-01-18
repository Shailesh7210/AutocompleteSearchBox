import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false)

  const fetchData = async () => {
    const data = await fetch("https://dummyjson.com/recipes/search?q="+ input);
    const json = await data.json();
    setResults(json?.recipes)
  };

  useEffect(()=>{
    const timer = setTimeout(fetchData(),500);
  },[input])


  return (
    <div>
      <h1 className="App">Autocomplete Search Bar</h1>
      <div>
        <input
          type="text"
          className="search-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={()=>setShowResults(true)}
          onBlur={()=>setShowResults(false)}
        />
        {showResults &&(<div className="results-contsiner">
          {results.map((r)=><span className="results" key={r.id}>{r.name}</span>)}
        </div>)}
      </div>
    </div>
  );
};

export default App;
