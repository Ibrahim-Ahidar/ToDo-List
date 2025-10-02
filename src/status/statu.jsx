import { Button, ButtonGroup, Box } from "@mui/material";
import { AppContext } from "../context/myContext.jsx";
import { useContext } from "react";

export default function Status() {
  const { filterChoice, setFilterChoice } = useContext(AppContext);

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
          onClick={() => setFilterChoice("All")}
          sx={{
            backgroundColor:
              filterChoice === "All" ? "primary.main" : "grey.300",
            color: filterChoice === "All" ? "white" : "text.secondary",
            "&:hover": {
              backgroundColor:
                filterChoice === "All" ? "primary.dark" : "grey.400",
            },
          }}
        >
          All
        </Button>
        <Button
          onClick={() => setFilterChoice("Done")}
          sx={{
            backgroundColor:
              filterChoice === "Done" ? "primary.main" : "grey.300",
            color: filterChoice === "Done" ? "white" : "text.secondary",
            "&:hover": {
              backgroundColor:
                filterChoice === "Done" ? "primary.dark" : "grey.400",
            },
          }}
        >
          Done
        </Button>
        <Button
          onClick={() => setFilterChoice("Not done")}
          sx={{
            backgroundColor:
              filterChoice === "Not done" ? "primary.main" : "grey.300",
            color: filterChoice === "Not done" ? "white" : "text.secondary",
            "&:hover": {
              backgroundColor:
                filterChoice === "Not done" ? "primary.dark" : "grey.400",
            },
          }}
        >
          Not Done
        </Button>
      </ButtonGroup>
    </Box>
  );
}
