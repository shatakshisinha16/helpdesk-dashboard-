import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchAPI } from "../api/api";
import {
  Container,
  Typography,
  Box,
  Button,
  TextField,
  Stack,
  Chip,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  Paper,
  Divider,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

export default function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [comment, setComment] = useState("");
  const [assignee, setAssignee] = useState("");
  const [agents, setAgents] = useState([]);
  const [error, setError] = useState("");

  const loadTicket = useCallback(async () => {
    try {
      const res = await fetchAPI(`/tickets/${id}`);
      setTicket(res);
    } catch (err) {
      setError(err.error?.message || "Failed to load ticket");
    }
  }, [id]);

  const loadAgents = useCallback(async () => {
    try {
      const res = await fetchAPI("/users");
      setAgents(res.users.filter((u) => u.role === "agent"));
    } catch (err) {
      console.error("Failed to load agents", err);
    }
  }, []);

  useEffect(() => {
    loadTicket();
    loadAgents();
  }, [loadTicket, loadAgents]);

  const handleAddComment = async () => {
    if (!comment.trim()) return;
    try {
      await fetchAPI(`/tickets/${id}/comments`, {
        method: "POST",
        body: { text: comment },
      });
      setComment("");
      loadTicket();
    } catch (err) {
      setError(err.error?.message || "Failed to add comment");
    }
  };

  const handleClose = async () => {
    try {
      await fetchAPI(`/tickets/${id}/close`, { method: "PATCH" });
      loadTicket();
    } catch (err) {
      setError(err.error?.message || "Failed to close ticket");
    }
  };

  const handleAssign = async () => {
    if (!assignee) return;
    try {
      await fetchAPI(`/tickets/${id}/assign`, {
        method: "POST",
        body: { assignee },
      });
      setAssignee("");
      loadTicket();
    } catch (err) {
      setError(err.error?.message || "Failed to assign ticket");
    }
  };

  if (!ticket)
    return (
      <Typography sx={{ mt: 5, textAlign: "center" }}>Loading...</Typography>
    );

  return (
    <Container sx={{ py: 5 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate("/dashboard")}
        sx={{
          mb: 3,
          textTransform: "none",
          color: "primary.main",
          fontWeight: 600,
          "&:hover": { backgroundColor: "rgba(25,118,210,0.08)" },
        }}
      >
        Back to Dashboard
      </Button>

      <Paper
        sx={{
          p: 4,
          borderRadius: 3,
          boxShadow: 6,
          transition: "0.3s",
          "&:hover": { boxShadow: 12 },
        }}
      >
        {/* Ticket Header */}
        <Typography variant="h5" fontWeight={700} mb={1}>
          {ticket.title}
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={2}>
          {ticket.description}
        </Typography>

        <Stack direction="row" spacing={1} mb={3}>
          <Chip
            label={ticket.status.toUpperCase()}
            color={ticket.status === "open" ? "success" : "default"}
            sx={{ fontWeight: 600 }}
          />
          {ticket.assigned_to && (
            <Chip
              label={`Assigned: ${ticket.assigned_to}`}
              variant="outlined"
              color="primary"
              sx={{ fontWeight: 500 }}
            />
          )}
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Timeline */}
        <Typography variant="h6" fontWeight={600} mb={2}>
          Timeline
        </Typography>
        <Box mb={3}>
          {ticket.timeline?.length ? (
            ticket.timeline.map((t, idx) => (
              <Typography
                key={idx}
                color="text.secondary"
                sx={{ mb: 1, borderLeft: "2px solid #1976d2", pl: 2, py: 0.5 }}
              >
                <strong>{new Date(t.at).toLocaleString()}</strong> — {t.action} by{" "}
                <strong>{t.by}</strong>
              </Typography>
            ))
          ) : (
            <Typography color="text.secondary">No timeline available.</Typography>
          )}
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Comments */}
        <Typography variant="h6" fontWeight={600} mb={2}>
          Comments
        </Typography>
        <Box mb={3}>
          {ticket.comments?.length ? (
            ticket.comments.map((c, idx) => (
              <Typography
                key={idx}
                color="text.secondary"
                sx={{ mb: 1, borderLeft: "2px solid #64b5f6", pl: 2, py: 0.5 }}
              >
                <strong>{c.by}</strong> — {c.text}{" "}
                <Typography
                  component="span"
                  color="text.disabled"
                  sx={{ fontSize: "0.8rem" }}
                >
                  ({new Date(c.at).toLocaleString()})
                </Typography>
              </Typography>
            ))
          ) : (
            <Typography color="text.secondary">No comments yet.</Typography>
          )}

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mt={2}>
            <TextField
              label="Add a comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              fullWidth
            />
            <Button
              variant="contained"
              onClick={handleAddComment}
              sx={{
                px: 3,
                fontWeight: 600,
                background: "linear-gradient(90deg, #1976d2, #42a5f5)",
                "&:hover": {
                  background: "linear-gradient(90deg, #1565c0, #1e88e5)",
                },
              }}
            >
              Add
            </Button>
          </Stack>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Actions */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          {ticket.status !== "closed" && (
            <Button
              variant="contained"
              color="error"
              onClick={handleClose}
              sx={{ flex: 1, fontWeight: 600 }}
            >
              Close Ticket
            </Button>
          )}

          <FormControl fullWidth sx={{ flex: 2 }}>
            <InputLabel>Assign to Agent</InputLabel>
            <Select
              value={assignee}
              label="Assign to Agent"
              onChange={(e) => setAssignee(e.target.value)}
            >
              {agents.map((agent) => (
                <MenuItem key={agent.email} value={agent.email}>
                  {agent.email}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            onClick={handleAssign}
            sx={{
              flex: 1,
              fontWeight: 600,
              background: "linear-gradient(90deg, #1976d2, #42a5f5)",
              "&:hover": {
                background: "linear-gradient(90deg, #1565c0, #1e88e5)",
              },
            }}
          >
            Assign
          </Button>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mt: 3, borderRadius: 2 }}>
            {error}
          </Alert>
        )}
      </Paper>
    </Container>
  );
}
