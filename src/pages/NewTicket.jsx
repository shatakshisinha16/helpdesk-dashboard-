import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  MenuItem,
  Alert,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../api/api";

export default function NewTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sla, setSla] = useState(24);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const data = { title, description, sla_hours: sla };
      await fetchAPI("/tickets", { method: "POST", body: JSON.stringify(data) });
      navigate("/dashboard");
    } catch (err) {
      setError(err.error?.message || "Failed to create ticket");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1565c0 0%, #1e88e5 100%)",
      }}
    >
      <Paper
        sx={{
          p: 5,
          width: 450,
          borderRadius: 4,
          backdropFilter: "blur(15px)",
          backgroundColor: "rgba(255,255,255,0.9)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          textAlign="center"
          mb={3}
          color="primary.main"
        >
          Create New Ticket
        </Typography>

        <Box display="flex" flexDirection="column" gap={3}>
          <TextField
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            rows={4}
            fullWidth
          />
          <TextField
            label="SLA Hours"
            select
            value={sla}
            onChange={(e) => setSla(parseInt(e.target.value))}
            fullWidth
          >
            {[24, 48, 72].map((h) => (
              <MenuItem key={h} value={h}>
                {h} hours
              </MenuItem>
            ))}
          </TextField>

          {error && (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              py: 1.4,
              fontWeight: 600,
              borderRadius: 3,
              background:
                "linear-gradient(90deg, #1976d2, #2196f3)",
              "&:hover": { background: "linear-gradient(90deg, #1565c0, #1e88e5)" },
            }}
          >
            Submit Ticket
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/dashboard")}
            sx={{
              borderRadius: 3,
              py: 1.2,
              fontWeight: 600,
              borderColor: "#1976d2",
              color: "#1976d2",
              "&:hover": {
                borderColor: "#1565c0",
                backgroundColor: "rgba(25,118,210,0.08)",
              },
            }}
          >
            Back to Dashboard
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
