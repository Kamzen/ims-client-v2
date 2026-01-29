import React from "react";
import { Box, Card, CardContent, Typography, Stack, Button, Divider, Grid, TextField } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const mockProfile = {
  name: "Jane Doe",
  email: "jane@acme.com",
  cellphone: "+27 82 123 4567",
  organization: "Acme Corp",
  sdl: "SDL-123456",
  bank: {
    name: "FNB",
    account: "62012345678",
    branch: "250655"
  },
  supportingDocs: [
    { name: "Bank Confirmation Letter.pdf", url: "#" },
    { name: "User Agreement.pdf", url: "#" }
  ]
};

const ServiceProviderProfile = () => {
  return (
    <Box>
      <Typography variant="h4" mb={2}>
        My Profile
      </Typography>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>Personal Information</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField label="Full Name" value={mockProfile.name} fullWidth disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Email" value={mockProfile.email} fullWidth disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Cellphone" value={mockProfile.cellphone} fullWidth disabled />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>Organization Details</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField label="Organization" value={mockProfile.organization} fullWidth disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="SDL Number" value={mockProfile.sdl} fullWidth disabled />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" mb={2}>Banking Details</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <TextField label="Bank Name" value={mockProfile.bank.name} fullWidth disabled />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField label="Account Number" value={mockProfile.bank.account} fullWidth disabled />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField label="Branch Code" value={mockProfile.bank.branch} fullWidth disabled />
            </Grid>
          </Grid>
          <Stack direction="row" spacing={2} mt={2}>
            <Button variant="outlined" startIcon={<CloudUploadIcon />}>
              Update Bank Details
            </Button>
          </Stack>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Supporting Documents</Typography>
          <Stack spacing={1}>
            {mockProfile.supportingDocs.map((doc, idx) => (
              <Stack direction="row" spacing={2} alignItems="center" key={idx}>
                <Typography>{doc.name}</Typography>
                <Button size="small" variant="outlined" href={doc.url} target="_blank">
                  Download
                </Button>
              </Stack>
            ))}
          </Stack>
          <Divider sx={{ my: 2 }} />
          <Button variant="contained" startIcon={<CloudUploadIcon />}>Upload New Document</Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ServiceProviderProfile;
