import React, { useEffect, useState } from "react";
import { fetcher } from "../utils/fetcher";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import PermissionGuard from "../components/PermissionGuard";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setUsers(await fetcher("/api/users"));
  }

  function handleEdit(u) {
    setEditId(u.id);
    setForm({ ...u });
  }

  function handleCancel() {
    setEditId(null);
    setForm({});
    setErr("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editId) {
        await fetcher(`/api/users/${editId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
      } else {
        await fetcher("/api/users", {
          method: "POST",
          body: JSON.stringify(form),
        });
      }
      handleCancel();
      load();
    } catch (e) {
      setErr(e.message);
    }
  }

  async function handleDelete(id) {
    if (window.confirm("Delete user?")) {
      await fetcher(`/api/users/${id}`, { method: "DELETE" });
      load();
    }
  }

  return (
    <Paper>
      <Typography variant="h4" gutterBottom>
        Users
      </Typography>
      <PermissionGuard module="users" action="create">
        <Card>
          <CardContent>
            <Typography variant="h6">
              {editId ? "Edit User" : "Add New User"}
            </Typography>
            <form onSubmit={handleSubmit}>
              <Box display="flex" flexWrap="wrap" gap={2}>
                <TextField
                  label="Name"
                  required
                  value={form.name || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Email"
                  required
                  value={form.email || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                  type="email"
                />
                <TextField
                  label="Whatsapp"
                  value={form.whatsapp || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, whatsapp: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Preferred Channel"
                  select
                  value={form.preferred_channel || ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      preferred_channel: e.target.value,
                    }))
                  }
                  SelectProps={{ native: true }}
                  sx={{ flex: 1 }}
                >
                  <option value="in-app">In-App</option>
                  <option value="email">Email</option>
                  <option value="whatsapp">Whatsapp</option>
                </TextField>
                <TextField
                  label="Password"
                  type="password"
                  value={form.password || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                  inputProps={{ minLength: 8 }}
                  required={!editId}
                />
              </Box>
              {err && (
                <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                  {err}
                </Typography>
              )}
              <CardActions>
                <Button type="submit" variant="contained" color="primary">
                  {editId ? "Update" : "Add"}
                </Button>
                {editId && (
                  <Button onClick={handleCancel} color="secondary">
                    Cancel
                  </Button>
                )}
              </CardActions>
            </form>
          </CardContent>
        </Card>
      </PermissionGuard>
      <List>
        {users.map((u) => (
          <ListItem key={u.id}>
            <Card sx={{ width: "100%" }}>
              <CardContent>
                <Typography variant="h6">
                  {u.name} ({u.email})
                </Typography>
                <Typography variant="body2">
                  Roles:{" "}
                  {(u.roles || [])
                    .map((r) => r.role)
                    .join(", ")}
                </Typography>
              </CardContent>
              <CardActions>
                <PermissionGuard module="users" action="update">
                  <Button onClick={() => handleEdit(u)}>Edit</Button>
                </PermissionGuard>
                <PermissionGuard module="users" action="delete">
                  <Button color="error" onClick={() => handleDelete(u.id)}>
                    Delete
                  </Button>
                </PermissionGuard>
              </CardActions>
            </Card>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}