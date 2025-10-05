import React from "react";
import { Card, CardContent, Typography, Button, CardActions } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function TicketCard({ ticket }) {
  const navigate = useNavigate();

  return (
    <Card
      sx={{
        minWidth: 275,
        background: "linear-gradient(145deg, #1e88e5 0%, #2196f3 100%)",
        color: "#fff",
      }}
    >
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {ticket.title}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
          Status: {ticket.status} | SLA: {ticket.sla_hours} hrs
        </Typography>
        <Typography variant="body2">{ticket.description}</Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          sx={{
            bgcolor: "#fff",
            color: "#1976d2",
            borderRadius: "10px",
            "&:hover": { bgcolor: "#e3f2fd" },
          }}
          onClick={() => navigate(`/tickets/${ticket._id}`)}
        >
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}
