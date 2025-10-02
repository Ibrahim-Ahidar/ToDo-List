import { Button, Stack, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useContext } from "react";
import { AppContext } from "../context/myContext.jsx";
import { v4 as uuid } from "uuid";

export default function Add() {
  const { setArrayTasks, val, setVal, setEvent, handleClick } =
    useContext(AppContext);

  function propsTaskAdd(newTask) {
    if (!newTask?.trim()) return;
    setArrayTasks((prev) => [
      ...prev,
      { id: uuid(), text: newTask.trim(), completed: false },
    ]);
  }

  const handleAddTask = () => {
    if (val.trim()) {
      propsTaskAdd(val);
      setVal("");
      setEvent("added ");
      handleClick();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{
        backgroundColor: "white",
        p: 2,
        borderRadius: 2,
      }}
    >
      <TextField
        fullWidth
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyPress={handleKeyPress}
        label="Add a new task"
        variant="outlined"
        size="medium"
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
          },
        }}
      />
      <Button
        variant="contained"
        onClick={() => {
          handleAddTask();
        }}
        startIcon={<AddIcon />}
        sx={{
          minWidth: 120,
          borderRadius: 2,
          textTransform: "none",
          fontSize: "1rem",
          fontWeight: 600,
          boxShadow: 2,
          "&:hover": {
            boxShadow: 4,
          },
        }}
      >
        Add
      </Button>
    </Stack>
  );
}
