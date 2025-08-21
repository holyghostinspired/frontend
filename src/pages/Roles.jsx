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

export default function Roles() {
  const [roles, setRoles] = useState([]);
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setRoles(await fetcher("/api/roles"));
  }

  function handleEdit(r) {
    setEditId(r.id);
    setForm({ ...r });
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
        await fetcher(`/api/roles/${editId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
      } else {
        await fetcher("/api/roles", {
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
    if (window.confirm("Delete role?")) {
      await fetcher(`/api/roles/${id}`, { method: "DELETE" });
      load();
    }
  }

  return (
    <Paper>
      <Typography variant="h4" gutterBottom>
        Roles
      </Typography>
      <PermissionGuard module="roles" action="create">
        <Card>
          <CardContent>
            <Typography variant="h6">
              {editId ? "Edit Role" : "Add New Role"}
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
                  label="Description"
                  value={form.description || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, description: e.target.value }))
                  }
                  sx={{ flex: 2 }}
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
        {roles.map((r) => (
          <ListItem key={r.id}>
            <Card sx={{ width: "100%" }}>
              <CardContent>
                <Typography variant="h6">{r.name}</Typography>
                <Typography variant="body2">{r.description}</Typography>
              </CardContent>
              <CardActions>
                <PermissionGuard module="roles" action="update">
                  <Button onClick={() => handleEdit(r)}>Edit</Button>
                </PermissionGuard>
                <PermissionGuard module="roles" action="delete">
                  <Button color="error" onClick={() => handleDelete(r.id)}>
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