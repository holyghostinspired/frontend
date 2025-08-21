import React from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
  const { user } = useAuth();
  return (
    <Paper>
      <Typography variant="h4" gutterBottom>
        Welcome to the CMMS Dashboard
      </Typography>
      <Typography variant="body1">
        You are logged in as <b>{user?.name}</b> ({user?.email})
      </Typography>
    </Paper>
  );
}