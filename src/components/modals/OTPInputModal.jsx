import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import { IconButton, Stack, Typography } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import OTPInputWapper from "../form-inputs/OTPInputWrapper";
import { gradientPrimary } from "../../theme/theme";
import CloseIcon from "@mui/icons-material/Close";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function OTPInputModal({ open, setOpen }) {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle
          sx={{
            m: 0,
            p: 2,
            backgroundImage: gradientPrimary,
            color: "#FFFFFF",
            fontSize: 20
          }}
          id="customized-dialog-title"
        >
          Email Verification
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={() => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: "#FFFFFF"
          })}
        >
          <CloseIcon fontSize="large" />
        </IconButton>
        <DialogContent dividers sx={{ px: 10 }}>
          <Stack spacing={2} justifyContent="center" alignItems="center">
            <IconButton size="large">
              <EmailIcon fontSize="large" sx={{ color: "primary.main" }} />
            </IconButton>
            <Typography variant="h4" color="primary">
              Verify Email
            </Typography>
            <Typography variant="h6" textAlign="center">
              <span>Please Enter Verification Code Sent To</span> <br />{" "}
              <span>
                <a
                  href={`mailto:Unathi.Nkosiyane@fasset.org.za`}
                  style={{ textDecoration: "none" }}
                >
                  themba.makamu@fasset.org.za
                </a>{" "}
              </span>
            </Typography>
            <OTPInputWapper />
            <Button
              variant="contained"
              sx={{ width: "100%", backgroundImage: gradientPrimary }}
            >
              Verify
            </Button>
            <Typography variant="h6">
              Didn't receive a code?{" "}
              <span>
                <a
                  href={`mailto:Unathi.Nkosiyane@fasset.org.za`}
                  style={{ textDecoration: "none" }}
                >
                  Resend
                </a>{" "}
              </span>
            </Typography>
          </Stack>
        </DialogContent>
      </Dialog>
    </React.Fragment>
  );
}
