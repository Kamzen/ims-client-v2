import React from "react";
import { Box, Grid, Card, CardContent, Typography, Button, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate } from "react-router-dom";

const stats = [
  { label: "Assigned Invoices", value: 8, icon: <AssignmentIcon color="primary" /> },
  { label: "Approved", value: 5, icon: <CheckCircleIcon color="success" /> },
  { label: "Rejected", value: 1, icon: <CancelIcon color="error" /> },
];

const assignedInvoices = [
  { id: 101, number: "INV-2025-001", sp: "Acme Corp", status: "Pending", amount: "R12,000" },
  { id: 102, number: "INV-2025-002", sp: "Beta Ltd", status: "Pending", amount: "R8,500" },
  { id: 103, number: "INV-2025-003", sp: "Acme Corp", status: "Pending", amount: "R15,400" },
];

const quickLinks = [
  { label: "My Profile", icon: <PersonIcon />, url: "/internal-user/profile" },
  { label: "View All Invoices", icon: <AssignmentIcon />, url: "/invoices" },
];

const InternalUserDashboard = () => {
  const navigate = useNavigate();
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        Internal User Dashboard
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
        Assigned Invoices
      </Typography>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Invoice #</TableCell>
              <TableCell>Service Provider</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {assignedInvoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell>{inv.number}</TableCell>
                <TableCell>{inv.sp}</TableCell>
                <TableCell>{inv.status}</TableCell>
                <TableCell>{inv.amount}</TableCell>
                <TableCell>
                  <Button size="small" variant="outlined" onClick={() => navigate(`/invoice/${inv.id}`)}>
                    Review
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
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

export default InternalUserDashboard;

