import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../api/api";

export default function Login() {
  const [mode, setMode] = useState("login"); // "login" or "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // for registration
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    try {
      const res = await fetchAPI("/login", {
        method: "POST",
        body: { email, password },
      });
      localStorage.setItem("token", res.token);
      navigate("/"); // Dashboard
    } catch (err) {
      setError(err?.error?.message || "Login failed");
    }
  };

  const handleRegister = async () => {
    setError("");
    try {
      await fetchAPI("/register", {
        method: "POST",
        body: { email, password, role },
      });
      alert("User registered successfully!");
      setMode("login");
      setEmail("");
      setPassword("");
      setRole("user");
    } catch (err) {
      setError(err?.error?.message || "Registration failed");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #1565c0 0%, #1e88e5 100%)",
      }}
    >
      <Paper
        sx={{
          p: 4,
          width: 360,
          backdropFilter: "blur(20px)",
          borderRadius: 3,
          boxShadow: "0px 8px 24px rgba(0,0,0,0.3)",
        }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 2, textAlign: "center", fontWeight: 600 }}
        >
          {mode === "login" ? "HelpDesk Login" : "Register User/Agent"}
        </Typography>

        <Stack direction="row" justifyContent="center" sx={{ mb: 2 }}>
          <ToggleButtonGroup
            value={mode}
            exclusive
            onChange={(e, val) => val && setMode(val)}
          >
            <ToggleButton value="login">Login</ToggleButton>
            <ToggleButton value="register">Register</ToggleButton>
          </ToggleButtonGroup>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          variant="outlined"
          type="password"
          fullWidth
          sx={{ mb: 2 }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {mode === "register" && (
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={(e, val) => val && setRole(val)}
            sx={{ mb: 2 }}
          >
            <ToggleButton value="user">User</ToggleButton>
            <ToggleButton value="agent">Agent</ToggleButton>
          </ToggleButtonGroup>
        )}

        <Button
          variant="contained"
          fullWidth
          sx={{
            bgcolor: "#1976d2",
            color: "#fff",
            fontWeight: 600,
            py: 1.2,
            "&:hover": { bgcolor: "#1565c0" },
          }}
          onClick={mode === "login" ? handleLogin : handleRegister}
        >
          {mode === "login" ? "Login" : "Register"}
        </Button>
      </Paper>
    </Box>
  );
}
