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
import PermissionGuard from "../components/PermissionGuard";
import Box from "@mui/material/Box";

export default function RBACMatrix() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setUsers(await fetcher("/api/users"));
    setRoles(await fetcher("/api/roles"));
  }

  async function assign(user_id, role_id) {
    try {
      await fetcher("/api/roles/assign", {
        method: "POST",
        body: JSON.stringify({ user_id, role_id }),
      });
      load();
    } catch (e) {
      setErr(e.message);
    }
  }

  async function remove(user_id, role_id) {
    try {
      await fetcher("/api/roles/remove", {
        method: "POST",
        body: JSON.stringify({ user_id, role_id }),
      });
      load();
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <Paper>
      <Typography variant="h4" gutterBottom>
        User-Role Assignment Matrix
      </Typography>
      {err && (
        <Typography color="error" variant="body2" sx={{ mb: 2 }}>
          {err}
        </Typography>
      )}
      <List>
        {users.map((u) => (
          <ListItem key={u.id} alignItems="flex-start">
            <Card sx={{ width: "100%" }}>
              <CardContent>
                <Typography variant="h6">
                  {u.name} ({u.email})
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={2} mt={1}>
                  {roles.map((r) => {
                    const hasRole = (u.roles || []).some(
                      (ur) => ur.role === r.name
                    );
                    return (
                      <Card
                        key={r.id}
                        sx={{
                          minWidth: 120,
                          bgcolor: hasRole ? "success.light" : "grey.100",
                        }}
                      >
                        <CardContent>
                          <Typography>
                            {r.name}
                          </Typography>
                        </CardContent>
                        <CardActions>
                          <PermissionGuard module="user_roles" action="assign">
                            {!hasRole && (
                              <Button
                                size="small"
                                onClick={() => assign(u.id, r.id)}
                              >
                                Assign
                              </Button>
                            )}
                          </PermissionGuard>
                          <PermissionGuard module="user_roles" action="remove">
                            {hasRole && (
                              <Button
                                size="small"
                                color="error"
                                onClick={() => remove(u.id, r.id)}
                              >
                                Remove
                              </Button>
                            )}
                          </PermissionGuard>
                        </CardActions>
                      </Card>
                    );
                  })}
                </Box>
              </CardContent>
            </Card>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}