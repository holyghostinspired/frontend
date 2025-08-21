import React, { useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { fetcher } from "../utils/fetcher";
import { useNavigate } from "react-router-dom";

// Only shown if no users/tenants exist (enforced server-side)
export default function Register() {
  const [tenant, setTenant] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [member, setMember] = useState({
    title: "",
    first_name: "",
    surname: "",
    email: "",
  });
  const [err, setErr] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    setSuccess("");
    try {
      // Compose member section
      const memberPayload = {
        ...member,
        email,
      };
      await fetcher("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          tenant_name: tenant,
          user: { name, email, password },
          member: memberPayload,
        }),
      });
      setSuccess("Registration successful. You can now login.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (error) {
      setErr(error.message);
    }
  }

  return (
    <Box display="flex" justifyContent="center" mt={8}>
      <Paper sx={{ width: 500 }}>
        <Typography variant="h5" gutterBottom>
          Super Admin Registration
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Tenant Name"
            required
            fullWidth
            margin="normal"
            value={tenant}
            onChange={(e) => setTenant(e.target.value)}
          />
          <Typography variant="h6" sx={{ mt: 2 }}>
            Admin User Info
          </Typography>
          <TextField
            label="Full Name"
            required
            fullWidth
            value={name}
            margin="normal"
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Email"
            required
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
          <TextField
            label="Password"
            required
            fullWidth
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            inputProps={{ minLength: 8 }}
          />
          <Typography variant="h6" sx={{ mt: 2 }}>
            Member Info
          </Typography>
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            value={member.title}
            onChange={(e) =>
              setMember((m) => ({ ...m, title: e.target.value }))
            }
          />
          <TextField
            label="First Name"
            required
            fullWidth
            margin="normal"
            value={member.first_name}
            onChange={(e) =>
              setMember((m) => ({ ...m, first_name: e.target.value }))
            }
          />
          <TextField
            label="Surname"
            required
            fullWidth
            margin="normal"
            value={member.surname}
            onChange={(e) =>
              setMember((m) => ({ ...m, surname: e.target.value }))
            }
          />
          {err && (
            <Typography color="error" variant="body2">
              {err}
            </Typography>
          )}
          {success && (
            <Typography color="primary" variant="body2">
              {success}
            </Typography>
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
          >
            Register
          </Button>
        </form>
      </Paper>
    </Box>
  );
}