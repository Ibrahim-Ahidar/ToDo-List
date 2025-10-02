import * as React from "react";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import { AppContext } from "../context/myContext.jsx";

export default function SnackBar() {
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
  };

  const { open, event } = React.useContext(AppContext);
  const action = <React.Fragment>s</React.Fragment>;

  return (
    <div>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message="Note archived"
        action={action}
      >
        <Alert
          onClose={handleClose()}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {`task ${event} successfully`}
        </Alert>
      </Snackbar>
    </div>
  );
}
