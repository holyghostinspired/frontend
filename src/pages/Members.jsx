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

export default function Members() {
  const [members, setMembers] = useState([]);
  const [lookups, setLookups] = useState({});
  const [form, setForm] = useState({});
  const [editId, setEditId] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    load();
    // fetch lookups
    (async () => {
      const types = [
        "status",
        "member_type",
        "gender",
        "marital_status",
        "nationality",
      ];
      const all = {};
      await Promise.all(
        types.map(async (t) => {
          all[t] = await fetcher(`/api/lookups/${t}`);
        })
      );
      setLookups(all);
    })();
  }, []);

  async function load() {
    setMembers(await fetcher("/api/members"));
  }

  function handleEdit(m) {
    setEditId(m.id);
    setForm({ ...m });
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
        await fetcher(`/api/members/${editId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
      } else {
        await fetcher("/api/members", {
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
    if (window.confirm("Delete member?")) {
      await fetcher(`/api/members/${id}`, { method: "DELETE" });
      load();
    }
  }

  return (
    <Paper>
      <Typography variant="h4" gutterBottom>
        Members
      </Typography>
      <PermissionGuard module="members" action="create">
        <Card>
          <CardContent>
            <Typography variant="h6">
              {editId ? "Edit Member" : "Add New Member"}
            </Typography>
            <form onSubmit={handleSubmit}>
              <Box display="flex" flexWrap="wrap" gap={2}>
                <TextField
                  label="Title"
                  value={form.title || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, title: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="First Name"
                  required
                  value={form.first_name || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, first_name: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Surname"
                  required
                  value={form.surname || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, surname: e.target.value }))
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
                  label="Contact"
                  value={form.contact_primary || ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, contact_primary: e.target.value }))
                  }
                  sx={{ flex: 1 }}
                />
                <TextField
                  label="Nationality"
                  select
                  value={form.nationality_id || ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      nationality_id: e.target.value,
                    }))
                  }
                  SelectProps={{ native: true }}
                  sx={{ flex: 1 }}
                >
                  <option value=""></option>
                  {(lookups.nationality || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </TextField>
                <TextField
                  label="Gender"
                  select
                  value={form.gender_id || ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      gender_id: e.target.value,
                    }))
                  }
                  SelectProps={{ native: true }}
                  sx={{ flex: 1 }}
                >
                  <option value=""></option>
                  {(lookups.gender || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </TextField>
                <TextField
                  label="Marital Status"
                  select
                  value={form.marital_status_id || ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      marital_status_id: e.target.value,
                    }))
                  }
                  SelectProps={{ native: true }}
                  sx={{ flex: 1 }}
                >
                  <option value=""></option>
                  {(lookups.marital_status || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </TextField>
                <TextField
                  label="Member Type"
                  select
                  value={form.member_type_id || ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      member_type_id: e.target.value,
                    }))
                  }
                  SelectProps={{ native: true }}
                  sx={{ flex: 1 }}
                >
                  <option value=""></option>
                  {(lookups.member_type || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </TextField>
                <TextField
                  label="Status"
                  select
                  value={form.status_id || ""}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      status_id: e.target.value,
                    }))
                  }
                  SelectProps={{ native: true }}
                  sx={{ flex: 1 }}
                >
                  <option value=""></option>
                  {(lookups.status || []).map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name}
                    </option>
                  ))}
                </TextField>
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
        {members.map((m) => (
          <ListItem key={m.id}>
            <Card sx={{ width: "100%" }}>
              <CardContent>
                <Typography variant="h6">
                  {m.first_name} {m.surname} ({m.email})
                </Typography>
                <Typography variant="body2">
                  Type: {m.member_type} | Status: {m.status} | Gender: {m.gender}
                </Typography>
                <Typography variant="body2">
                  Contact: {m.contact_primary} | Nationality: {m.nationality}
                </Typography>
              </CardContent>
              <CardActions>
                <PermissionGuard module="members" action="update">
                  <Button onClick={() => handleEdit(m)}>Edit</Button>
                </PermissionGuard>
                <PermissionGuard module="members" action="delete">
                  <Button color="error" onClick={() => handleDelete(m.id)}>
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