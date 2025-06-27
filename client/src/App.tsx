import { useState } from "react";
import "./App.css";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import PlayersTable from "./components/PlayersTable";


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


  return (
    <Box sx={{ p: 3 }}>
      <Button variant='contained' onClick={() => setActive(!active)} sx={{ mb: 2 }}>
        Add a new Game
      </Button>
      {active && (
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            maxWidth: 400,
            mb: 4,
          }}
        >
          <TextField
            label="Name of the game"
            variant="outlined"
            id="game"
            name="game"
            value={gameName}
            onChange={(e) => setGameName(e.target.value)}
            required
          />

          {gameName.trim() && (
            <Box>
              <Typography variant="h6" sx={{ mb: 1 }}>
                Players
              </Typography>
              {players.map((playerName, index) => (
                <TextField
                  key={index}
                  label={`Player ${index + 1}`}
                  variant="outlined"
                  id={`player-${index + 1}`}
                  name={`player-${index + 1}`}
                  value={playerName}
                  onChange={(e) => handlePlayerChange(index, e.target.value)}
                  sx={{ mb: 1, width: "100%" }}
                />
              ))}
              <IconButton
                color="primary"
                onClick={() => setPlayers((prev) => [...prev, ""])}
                sx={{ mt: 1 }}
                aria-label="Add Another Player"
              >
                <AddIcon />
              </IconButton>
            </Box>
          )}

          <Button type="submit" variant="contained" color="primary">
            Create
          </Button>
        </Box>
      )}
      <PlayersTable players={players} gameName={gameName} />
    </Box>
  );
}

export default App;
