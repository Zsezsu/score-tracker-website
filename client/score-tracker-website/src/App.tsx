import { useState } from "react";
import "./App.css";
import Button from "@mui/material/Button";

interface FormDataShape {
  game: string;
  players: string[];
}

function App() {
  const [active, setActive] = useState<boolean>(false);
  const [gameName, setGameName] = useState<string>("");
  const [players, setPlayers] = useState<string[]>([""]);


  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const formObject: Record<string, FormDataEntryValue> = Object.fromEntries(formData.entries());
    console.log(formObject);
  }


  function handlePlayerChange(index: number, playerName: string): void {
    const newPlayers = [...players];
    newPlayers[index] = playerName;
    setPlayers(newPlayers);
  }

  function handleAddPlayerInput() {}

  return (
    <>
      <Button variant='contained' onClick={() => setActive(!active)}>
        Add a new Game
      </Button>
      {active && (
        <form onSubmit={handleSubmit}>
          <label htmlFor='game'>Name of the game</label>
          <input
            type='text'
            id='game'
            name='game'
            value={gameName}
            onChange={(e) => setGameName(e.target.value)}
          />

          {gameName.trim() && (
            <>
              <h3>Players</h3>
              {players.map((playerName, index) => (
                <div key={index}>
                  <label htmlFor={`player-${index + 1}`}>Player {index + 1}</label>
                  <input
                    type='text'
                    id={`player-${index + 1}`}
                    name={`player-${index + 1}`}
                    value={playerName}
                    onChange={(e) => handlePlayerChange(index, e.target.value)}
                  />
                </div>
              ))}
              <button type='button' onClick={()=> setPlayers((prev) => [...prev, ""])}>
                Add Another Player
              </button>
            </>
          )}

          <button type='submit'>Create</button>
        </form>
      )}
    </>
  );
}

export default App;
