import React from "react";
import { Box, Grid, Card, CardContent, Typography, Button, Stack } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import ReceiptIcon from "@mui/icons-material/Receipt";
import InsightsIcon from "@mui/icons-material/Insights";
import ErrorIcon from "@mui/icons-material/Error";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Service Providers", value: 42, icon: <PeopleIcon color="primary" /> },
  { label: "Internal Users", value: 17, icon: <VerifiedUserIcon color="secondary" /> },
  { label: "Total Invoices", value: 184, icon: <ReceiptIcon color="info" /> },
  { label: "Approved Invoices", value: 123, icon: <InsightsIcon color="success" /> },
  { label: "Rejected Invoices", value: 12, icon: <ErrorIcon color="error" /> },
];

const quickLinks = [
  { label: "Manage Service Providers", url: "/admin/service-providers" },
  { label: "Manage Internal Users", url: "/admin/internal-users" },
  { label: "Workflow Config", url: "/workflow" },
  { label: "Reports", url: "/reports" },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Admin Dashboard
      </Typography>
      <Grid container spacing={3} mb={3}>
        {stats.map((stat) => (
          <Grid item xs={12} sm={6} md={3} key={stat.label}>
            <Card sx={{ display: "flex", alignItems: "center", px: 2, py: 1 }}>
              <Box pr={2}>{stat.icon}</Box>
              <CardContent sx={{ flex: 1 }}>
                <Typography variant="h6">{stat.value}</Typography>
                <Typography color="text.secondary" fontSize={14}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography variant="h6" mb={2}>
        Quick Links
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        {quickLinks.map((link) => (
          <Button
            key={link.url}
            variant="contained"
            color="primary"
            size="large"
            startIcon={<DashboardIcon />}
            onClick={() => navigate(link.url)}
          >
            {link.label}
          </Button>
        ))}
      </Stack>
    </Box>
  );
};

export default AdminDashboard;

