import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  IconButton,
  Chip,
  Button,
  Tabs,
  Tab
} from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import MarkEmailUnreadIcon from "@mui/icons-material/MarkEmailUnread";

const mockNotifications = [
  {
    id: 1,
    title: "Invoice Approved",
    message: "Your invoice #1234 has been approved.",
    type: "success",
    status: "unread",
    date: "2025-07-14 15:01"
  },
  {
    id: 2,
    title: "New Invoice Assigned",
    message: "Invoice #4321 has been assigned to you for review.",
    type: "info",
    status: "unread",
    date: "2025-07-14 12:44"
  },
  {
    id: 3,
    title: "Profile Updated",
    message: "Your profile changes have been saved.",
    type: "info",
    status: "read",
    date: "2025-07-13 09:20"
  },
  {
    id: 4,
    title: "Invoice Rejected",
    message: "Invoice #5678 was rejected. Reason: Missing PO.",
    type: "error",
    status: "read",
    date: "2025-07-12 16:22"
  }
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState("all");

  const handleMarkRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "read" } : n))
    );
  };

  const handleMarkUnread = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "unread" } : n))
    );
  };

  const filtered =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.status === filter);

  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Notification Center
      </Typography>
      <Tabs
        value={filter}
        onChange={(_, v) => setFilter(v)}
        sx={{ mb: 2 }}
      >
        <Tab label="All" value="all" />
        <Tab label="Unread" value="unread" />
        <Tab label="Read" value="read" />
      </Tabs>
      <Stack spacing={2}>
        {filtered.length === 0 && (
          <Typography color="text.secondary">No notifications found.</Typography>
        )}
        {filtered.map((n) => (
          <Card
            key={n.id}
            sx={{
              borderLeft: `6px solid ${
                n.type === "success"
                  ? "#4caf50"
                  : n.type === "error"
                  ? "#f44336"
                  : "#2196f3"
              }`,
              background: n.status === "unread" ? "#e3f2fd" : "#fafafa"
            }}
          >
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2}>
                <NotificationsActiveIcon color={n.type === "error" ? "error" : n.type === "success" ? "success" : "info"} />
                <Box flex={1}>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {n.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {n.message}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {n.date}
                  </Typography>
                </Box>
                <Chip
                  label={n.status === "unread" ? "Unread" : "Read"}
                  color={n.status === "unread" ? "primary" : "default"}
                  size="small"
                  sx={{ mr: 1 }}
                />
                {n.status === "unread" ? (
                  <IconButton onClick={() => handleMarkRead(n.id)} title="Mark as read">
                    <MarkEmailReadIcon color="success" />
                  </IconButton>
                ) : (
                  <IconButton onClick={() => handleMarkUnread(n.id)} title="Mark as unread">
                    <MarkEmailUnreadIcon color="info" />
                  </IconButton>
                )}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
};

export default Notifications;

