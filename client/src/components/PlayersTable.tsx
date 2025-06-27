import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

type TableProps = {
  players: string[];
  gameName: string;
};

function PlayersTable({ players, gameName }: TableProps) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell
              colSpan={2}
              align='center'
              style={{ fontWeight: "bold", fontSize: "1.2rem" }}>
              {gameName}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Players</TableCell>
            <TableCell>Scores</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {players.map((player, idx) => (
            <TableRow key={idx}>
              <TableCell colSpan={2}>{player}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default PlayersTable;
