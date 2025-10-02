import {
  Container,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Paper,
} from "@mui/material";
import Status from "../status/statu.jsx";
import Tasks from "../tasks/tasks.jsx";
import Add from "../add/addInputs.jsx";
import SnackBar from "../components/snackBar.jsx";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/myContext.jsx";

function TodoList() {
  const {
    arrayTasks,
    setArrayTasks,
    editOpen,
    setEditOpen,
    editId,
    setEditId,
    editValue,
    setEditValue,
    deleteOpen,
    setDeleteOpen,
    setEvent,
    handleClick,
  } = useContext(AppContext);

  const [taskToDeleteId, setTaskToDeleteId] = useState(null);

  function handleEditTask(indexToEdit, newText) {
    setArrayTasks((prev) =>
      prev.map((t, i) => (i === indexToEdit ? { ...t, text: newText } : t))
    );
  }

  function handleCloseEdit() {
    setEditOpen(false);
    setEditId(null);
    setEditValue("");
  }

  function handleSaveEdit() {
    if (editId === null) return;
    handleEditTask(editId, editValue);
    handleCloseEdit();
  }

  function openDeleteDialog(id) {
    setTaskToDeleteId(id);
    setDeleteOpen(true);
  }

  function handleCloseDelete() {
    setDeleteOpen(false);
    setTaskToDeleteId(null);
  }

  function handleConfirmDelete() {
    setArrayTasks((prev) => prev.filter((t) => t.id !== taskToDeleteId));
    handleCloseDelete();
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(arrayTasks));
  }, [arrayTasks]);

  return (
    <>
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          py: 4,
        }}
      >
        <Container maxWidth="md">
          <Paper
            elevation={3}
            sx={{
              borderRadius: 3,
              overflow: "hidden",
              backgroundColor: "white",
            }}
          >
            <Box
              sx={{
                background: (theme) =>
                  `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.main}dd 100%)`,
                py: 3,
                px: 3,
                color: "white",
                textAlign: "center",
              }}
            >
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  letterSpacing: 1,
                  mb: 0.5,
                }}
              >
                My Tasks
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Stay organized and productive
              </Typography>
            </Box>

            <Box sx={{ p: 3 }}>
              <Status />

              <Card
                elevation={0}
                sx={{
                  mt: 2,
                  backgroundColor: "#fafafa",
                  borderRadius: 2,
                }}
              >
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                  <Box
                    sx={{
                      height: "50vh",
                      maxHeight: "50vh",
                      overflowY: "auto",
                      mb: 2,
                      pr: 1,
                      "&::-webkit-scrollbar": {
                        width: "8px",
                      },
                      "&::-webkit-scrollbar-track": {
                        backgroundColor: "#f1f1f1",
                        borderRadius: 4,
                      },
                      "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "#c1c1c1",
                        borderRadius: 4,
                        "&:hover": {
                          backgroundColor: "#a8a8a8",
                        },
                      },
                    }}
                  >
                    <Tasks onRequestDelete={openDeleteDialog} />
                  </Box>
                  <Add />
                </CardContent>
              </Card>
            </Box>
          </Paper>
        </Container>

        <Dialog
          open={deleteOpen}
          onClose={handleCloseDelete}
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>
            Delete Task?
          </DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary">
              This task will be permanently deleted and cannot be recovered.
            </Typography>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              onClick={handleCloseDelete}
              variant="outlined"
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                handleConfirmDelete();
                setEvent("deleted");
                handleClick();
              }}
              variant="contained"
              color="error"
              sx={{ borderRadius: 2 }}
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog
          open={editOpen}
          onClose={handleCloseEdit}
          PaperProps={{
            sx: { borderRadius: 2 },
          }}
        >
          <DialogTitle sx={{ fontWeight: 600 }}>Edit Task</DialogTitle>
          <DialogContent sx={{ pt: 2 }}>
            <TextField
              autoFocus
              fullWidth
              label="Task"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              variant="outlined"
              sx={{ mt: 1 }}
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              onClick={handleCloseEdit}
              variant="outlined"
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                handleSaveEdit();
                setEvent("edited");
                handleClick();
              }}
              sx={{ borderRadius: 2 }}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
      <SnackBar />
    </>
  );
}

export default TodoList;
