import { Button, ButtonGroup, Box } from "@mui/material";
import { AppContext } from "../context/myContext.jsx";
import { useState, useContext, useEffect } from "react";

export default function Status({ onRequestDelete }) {
  const [choice, setChoice] = useState("All");
  const { arrayTasks, setMyFilteredArray } = useContext(AppContext);

  useEffect(() => {
    if (choice === "Done") {
      setMyFilteredArray(arrayTasks.filter((t) => t.completed === true));
      return;
    }
    if (choice === "Not done") {
      setMyFilteredArray(arrayTasks.filter((t) => t.completed === false));
      return;
    }
    setMyFilteredArray(arrayTasks);
  }, [choice, arrayTasks, setMyFilteredArray]);

  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <ButtonGroup
        variant="contained"
        sx={{
          boxShadow: 2,
          "& .MuiButton-root": {
            px: 3,
            py: 1,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
            borderRadius: 0,
            "&:first-of-type": {
              borderTopLeftRadius: 4,
              borderBottomLeftRadius: 4,
            },
            "&:last-of-type": {
              borderTopRightRadius: 4,
              borderBottomRightRadius: 4,
            },
          },
        }}
      >
        <Button
          onClick={() => setChoice("All")}
          sx={{
            backgroundColor: choice === "All" ? "primary.main" : "grey.300",
            color: choice === "All" ? "white" : "text.secondary",
            "&:hover": {
              backgroundColor: choice === "All" ? "primary.dark" : "grey.400",
            },
          }}
        >
          All
        </Button>
        <Button
          onClick={() => setChoice("Done")}
          sx={{
            backgroundColor: choice === "Done" ? "primary.main" : "grey.300",
            color: choice === "Done" ? "white" : "text.secondary",
            "&:hover": {
              backgroundColor: choice === "Done" ? "primary.dark" : "grey.400",
            },
          }}
        >
          Done
        </Button>
        <Button
          onClick={() => setChoice("Not done")}
          sx={{
            backgroundColor:
              choice === "Not done" ? "primary.main" : "grey.300",
            color: choice === "Not done" ? "white" : "text.secondary",
            "&:hover": {
              backgroundColor:
                choice === "Not done" ? "primary.dark" : "grey.400",
            },
          }}
        >
          Not Done
        </Button>
      </ButtonGroup>
    </Box>
  );
}
