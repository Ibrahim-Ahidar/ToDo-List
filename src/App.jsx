import TodoList from "./todoList/todoList";
import ThemeSwitcher from "./theme/theme";
import { AppContext } from "./context/myContext";
import { useState, useReducer, useMemo } from "react";
import appReducer from "./reducers/appReducer";
import "./App.css";

function App({ currentThemeKey, onThemeChange }) {
  const [arrayTasks, setArrayTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });
  const [filterChoice, setFilterChoice] = useState("All");
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [val, setVal] = useState("");
  const [event, setEvent] = useState();

  const [open, dispatchOpen] = useReducer(appReducer, false);
  const myFilteredArray = useMemo(() => {
    if (filterChoice === "Done") {
      return arrayTasks.filter((t) => t.completed === true);
    }
    if (filterChoice === "Not done") {
      return arrayTasks.filter((t) => t.completed === false);
    }
    return arrayTasks;
  }, [arrayTasks, filterChoice]);

  function handleDeleteTask(indexToRemove) {
    setArrayTasks((prev) => prev.filter((e, index) => index !== indexToRemove));
  }
  function handleClick() {
    dispatchOpen({ type: "open" });
    setTimeout(() => {
      dispatchOpen({ type: "close" });
    }, 3000);
  }

  return (
    <>
      <ThemeSwitcher
        currentThemeKey={currentThemeKey}
        onThemeChange={onThemeChange}
      />
      <AppContext.Provider
        value={{
          arrayTasks,
          setArrayTasks,
          editOpen,
          setEditOpen,
          editId,
          setEditId,
          editValue,
          setEditValue,
          val,
          setVal,
          deleteOpen,
          setDeleteOpen,
          handleDeleteTask,
          myFilteredArray,
          filterChoice,
          setFilterChoice,
          event,
          setEvent,
          handleClick,
          open,
        }}
      >
        <TodoList />
      </AppContext.Provider>
    </>
  );
}

export default App;
