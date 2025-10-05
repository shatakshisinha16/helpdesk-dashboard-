import { useEffect, useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Alert,
} from "@mui/material";
import { Logout, Brightness4, Brightness7 } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { fetchAPI } from "../api/api";
import TicketCard from "../components/TicketCard";

export default function Dashboard({ mode, setMode }) {
  const [tickets, setTickets] = useState([]);
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const isAdmin =
    token ? JSON.parse(atob(token.split(".")[1])).role === "admin" : false;

  useEffect(() => {
    fetchAPI("/tickets")
      .then((res) => setTickets(res.items))
      .catch(console.log);
  }, []);

  const loadUsers = async () => {
    try {
      const res = await fetchAPI("/users");
      setUsers(res.users);
      setShowUsers(true);
    } catch (err) {
      console.error("Failed to load users", err);
    }
  };

  const handleCreateTicket = async () => {
    if (!title || !description) {
      setError("Title and Description are required!");
      return;
    }
    try {
      const res = await fetch("http://127.0.0.1:5001/api/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "Idempotency-Key": "abc123",
        },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error("Failed to create ticket");
      const data = await res.json();
      setTickets((prev) => [data, ...prev]); // add new ticket to list
      setOpenCreate(false);
      setTitle("");
      setDescription("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Error creating ticket");
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", flexDirection: "column" }}>
      <AppBar
        position="static"
        sx={{
          background:
            mode === "light"
              ? "linear-gradient(90deg, #1565c0, #1e88e5)"
              : "linear-gradient(90deg, #0d47a1, #1976d2)",
          boxShadow: 2,
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            HelpDesk Dashboard
          </Typography>
          <Box>
            <IconButton
              color="inherit"
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              {mode === "light" ? <Brightness4 /> : <Brightness7 />}
            </IconButton>
            <IconButton
              color="inherit"
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/login");
              }}
            >
              <Logout />
            </IconButton>
            <Button
              onClick={() => setOpenCreate(true)}
              sx={{
                ml: 2,
                bgcolor: "secondary.main",
                color: "#fff",
                "&:hover": { bgcolor: "secondary.dark" },
              }}
            >
              Create Ticket
            </Button>
            {isAdmin && (
              <Button
                onClick={loadUsers}
                sx={{
                  ml: 2,
                  bgcolor: "primary.main",
                  color: "#fff",
                  "&:hover": { bgcolor: "primary.dark" },
                }}
              >
                Show Users
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Box sx={{ flex: 1, p: 3, overflow: "auto" }}>
        {showUsers ? (
          <TableContainer component={Paper} sx={{ borderRadius: 1 }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "primary.main" }}>
                  <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                    Email
                  </TableCell>
                  <TableCell sx={{ color: "#fff", fontWeight: 600 }}>
                    Role
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow
                    key={user.email}
                    sx={{
                      "&:hover": { bgcolor: "action.hover" },
                      transition: "0.3s",
                    }}
                  >
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ) : (
          <Grid container spacing={3}>
            {tickets.map((ticket) => (
              <Grid item xs={12} sm={6} md={4} key={ticket._id}>
                <TicketCard ticket={ticket} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Create Ticket Dialog */}
      {/* Create Ticket Dialog */}

      {/* Create Ticket Dialog */}
      <Dialog
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        PaperProps={{
          sx: {
            borderRadius: 2,
            overflow: "hidden",
            width: { xs: "95%", sm: 460 },
            background: mode === "light" ? "#fff" : "#1c1c1c",
            boxShadow: mode === "light"
              ? "0 10px 30px rgba(0,0,0,0.12)"
              : "0 10px 30px rgba(0,0,0,0.5)",
            transition: "0.3s",
          },
        }}
      >
        {/* Header */}
        <Box
          sx={{
            background: mode === "light"
              ? "linear-gradient(135deg, #1565c0, #1e88e5)"
              : "linear-gradient(135deg, #64b5f6, #42a5f5)",
            py: 2.5,
            px: 3,
            color: "#fff",
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: 0.5,
            textAlign: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          Create New Ticket
        </Box>

        {/* Content */}
        <DialogContent sx={{ py: 3, px: 3, display: "flex", flexDirection: "column", gap: 2 }}>
          {error && (
            <Alert
              severity="error"
              sx={{
                borderRadius: 2,
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              {error}
            </Alert>
          )}

          <TextField
            label="Title"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 1,
                backgroundColor: mode === "light" ? "#fdfdfd" : "#222",
                boxShadow: mode === "light"
                  ? "0 3px 10px rgba(0,0,0,0.05)"
                  : "0 3px 10px rgba(0,0,0,0.5)",
                transition: "0.3s",
              },
            }}
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 1,
                backgroundColor: mode === "light" ? "#fdfdfd" : "#222",
                boxShadow: mode === "light"
                  ? "0 3px 10px rgba(0,0,0,0.05)"
                  : "0 3px 10px rgba(0,0,0,0.5)",
                transition: "0.3s",
              },
            }}
          />
        </DialogContent>

        {/* Actions */}
        <DialogActions
          sx={{
            justifyContent: "space-between",
            px: 3,
            py: 2,
            backgroundColor: mode === "light" ? "#f7f9fc" : "#111",
          }}
        >
          <Button
            onClick={() => setOpenCreate(false)}
            sx={{
              color: mode === "light" ? "#1565c0" : "#64b5f6",
              fontWeight: 600,
              borderRadius: 3,
              "&:hover": { bgcolor: mode === "light" ? "#e3f2fd" : "#222" },
              transition: "0.3s",
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleCreateTicket}
            sx={{
              background: mode === "light"
                ? "linear-gradient(135deg, #1565c0, #1e88e5)"
                : "linear-gradient(135deg, #64b5f6, #42a5f5)",
              color: "#fff",
              fontWeight: 700,
              px: 5,
              py: 1.5,
              borderRadius: 3,
              boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
              "&:hover": {
                background: mode === "light"
                  ? "linear-gradient(135deg, #115293, #1565c0)"
                  : "linear-gradient(135deg, #42a5f5, #2196f3)",
              },
              transition: "0.3s",
            }}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
