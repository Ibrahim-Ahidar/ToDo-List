import Task from "../components/task.jsx";
import { useContext } from "react";
import { AppContext } from "../context/myContext.jsx";
export default function Tasks({ onRequestDelete }) {
  const { myFilteredArray } = useContext(AppContext);
  return (
    <>
      {myFilteredArray.map((task, index) => (
        <Task
          key={task.id}
          id={task.id}
          index={index}
          theTask={task.text}
          completed={task.completed}
          onRequestDelete={onRequestDelete}
        />
      ))}
    </>
  );
}
