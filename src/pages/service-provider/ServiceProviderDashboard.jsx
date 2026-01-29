import React from "react";
import { Box, Grid, Card, CardContent, Typography, Button, Stack } from "@mui/material";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import AddIcon from "@mui/icons-material/Add";
import ListAltIcon from "@mui/icons-material/ListAlt";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Invoices Submitted", value: 18, icon: <ReceiptLongIcon color="primary" /> },
  { label: "Approved", value: 14, icon: <CheckCircleIcon color="success" /> },
  { label: "Rejected", value: 2, icon: <CancelIcon color="error" /> },
];

const quickLinks = [
  { label: "Submit New Invoice", icon: <AddIcon />, url: "/addInvoice" },
  { label: "View Invoice History", icon: <ListAltIcon />, url: "/invoices" },
  { label: "My Profile", icon: <AccountCircleIcon />, url: "/service-provider/profile" },
];

const ServiceProviderDashboard = () => {
  const navigate = useNavigate();
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Service Provider Dashboard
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
        Quick Actions
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        {quickLinks.map((link) => (
          <Button
            key={link.url}
            variant="contained"
            color="primary"
            size="large"
            startIcon={link.icon}
            onClick={() => navigate(link.url)}
          >
            {link.label}
          </Button>
        ))}
      </Stack>
    </Box>
  );
};

export default ServiceProviderDashboard;

