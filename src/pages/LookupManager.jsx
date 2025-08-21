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

const LOOKUP_TYPES = [
  { key: "status", label: "Status Types" },
  { key: "member_type", label: "Member Types" },
  { key: "gender", label: "Genders" },
  { key: "marital_status", label: "Marital Statuses" },
  { key: "nationality", label: "Nationalities" },
];

export default function LookupManager() {
  const [type, setType] = useState(LOOKUP_TYPES[0].key);
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    load();
  }, [type]);

  async function load() {
    setItems(await fetcher(`/api/lookups/${type}`));
  }

  function handleEdit(item) {
    setEditId(item.id);
    setForm({ ...item });
  }

  function handleCancel() {
    setEditId(null);
    setForm({});
    setErr("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // TODO: Add POST/PUT endpoints to backend for lookups if not present
    handleCancel();
    load();
  }

  return (
    <Paper>
      <Typography variant="h4" gutterBottom>
        Lookup Manager
      </Typography>
      <Box>
        {LOOKUP_TYPES.map((t) => (
          <Button
            key={t.key}
            variant={type === t.key ? "contained" : "outlined"}
            onClick={() => setType(t.key)}
            sx={{ mr: 1, mb: 2 }}
          >
            {t.label}
          </Button>
        ))}
      </Box>
      <Card>
        <CardContent>
          <Typography variant="h6">
            {editId ? "Edit Item" : "Add New Item"}
          </Typography>
          <form onSubmit={handleSubmit}>
            <Box display="flex" gap={2}>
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
      <List>
        {items.map((item) => (
          <ListItem key={item.id}>
            <Card sx={{ width: "100%" }}>
              <CardContent>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2">{item.description}</Typography>
              </CardContent>
              <CardActions>
                <Button onClick={() => handleEdit(item)}>Edit</Button>
              </CardActions>
            </Card>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}