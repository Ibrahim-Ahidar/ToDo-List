import { Stack, Paper, IconButton, Tooltip, Typography } from "@mui/material";
import { green } from "@mui/material/colors";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useContext } from "react";
import { AppContext } from "../context/myContext.jsx";

export default function Task({
  id,
  index,
  theTask,
  completed,
  onRequestDelete,
}) {
  const {
    setArrayTasks,
    setEditOpen,
    setEditIndex,
    setEditValue,
    setDeleteOpen,
  } = useContext(AppContext);

  function handleStartEdit(index, currentText) {
    setEditIndex(index);
    setEditValue(currentText);
    setEditOpen(true);
  }

  function onClickDone(theId) {
    setArrayTasks((prev) =>
      prev.map((t) => (t.id === theId ? { ...t, completed: !t.completed } : t))
    );
  }

  return (
    <Paper
      elevation={1}
      sx={{
        mb: 1.5,
        borderRadius: 2,
        overflow: "hidden",
        transition: "all 0.3s ease",
        "&:hover": {
          elevation: 3,
          transform: "translateY(-2px)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          px: 2.5,
          py: 1.5,
          backgroundColor: completed ? "#f0f9ff" : "white",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2} flex={1}>
          <Tooltip
            title={completed ? "Mark as incomplete" : "Mark as complete"}
          >
            <IconButton
              onClick={() => onClickDone(id)}
              sx={{
                color: completed ? green[600] : "action.disabled",
                "&:hover": {
                  backgroundColor: completed
                    ? "rgba(76, 175, 80, 0.1)"
                    : "rgba(0,0,0,0.04)",
                },
              }}
            >
              {completed ? (
                <CheckCircleIcon sx={{ fontSize: 28 }} />
              ) : (
                <CheckCircleOutlineIcon sx={{ fontSize: 28 }} />
              )}
            </IconButton>
          </Tooltip>

          <Typography
            variant="body1"
            sx={{
              textDecoration: completed ? "line-through" : "none",
              color: completed ? "text.secondary" : "text.primary",
              flex: 1,
              wordBreak: "break-word",
              fontWeight: completed ? 400 : 500,
            }}
          >
            {theTask}
          </Typography>
        </Stack>

        <Stack direction="row" spacing={1}>
          <Tooltip title="Edit task">
            <IconButton
              onClick={() => handleStartEdit(index, theTask)}
              sx={{
                color: "primary.main",
                "&:hover": {
                  backgroundColor: "primary.light",
                  color: "primary.dark",
                },
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete task">
            <IconButton
              onClick={() => {
                setDeleteOpen(true);
                onRequestDelete(id);
              }}
              sx={{
                color: "error.main",
                "&:hover": {
                  backgroundColor: "error.light",
                  color: "error.dark",
                },
              }}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
    </Paper>
  );
}
