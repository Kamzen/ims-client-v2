import React from "react";
import { Box, Card, CardContent, Typography, Stack, Button, Divider, Grid, TextField } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

const mockProfile = {
  name: "John Smith",
  email: "john.smith@fasset.org",
  cellphone: "+27 83 555 1234",
  department: "Finance",
  role: "Finance Officer",
  signatureFile: "signature_john_smith.png"
};

const InternalUserProfile = () => {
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
          <Typography variant="h6" mb={2}>Department & Role</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField label="Department" value={mockProfile.department} fullWidth disabled />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField label="Role" value={mockProfile.role} fullWidth disabled />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <Typography variant="h6" mb={2}>Signature File</Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography>{mockProfile.signatureFile}</Typography>
            <Button size="small" variant="outlined" href="#" target="_blank">
              Download
            </Button>
            <Button variant="contained" startIcon={<CloudUploadIcon />}>Upload New Signature</Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default InternalUserProfile;
