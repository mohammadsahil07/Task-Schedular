import { useState } from "react";
import './TodoList.css'

function TodoList() {
  const [task, setTask] = useState([]);
  const [item, setItem] = useState("");

  const addItem = (event) => {
    setItem(event.target.value);
  };

  const addTask = () => {
    if (item.trim() !== "") {
      setTask((t) => [...t, item])  
      setItem("");
    }
  };
  const removeTask = (index) => {
    setTask((t) => t.filter((el, i) => i !== index));
  };

  const moveUp = (index) => {
    if (index > 0) {
      const arr = [...task];
      let temp = arr[index];
      arr[index] = arr[index - 1];
      arr[index - 1] = temp;
      setTask([...arr]);
    }
  };

  const moveDown = (index) => {
    if (index < task.length - 1) {
      const arr = [...task];
      let temp = arr[index];
      arr[index] = arr[index + 1];
      arr[index + 1] = temp;
      setTask([...arr]);
    }
  };

  return (
    <>
      <h1 className="heading">Task Scheduler</h1>
      <br></br>
     <div className="container"> <label className="label" htmlFor="item">Enter the task to add : </label>
      <input className="input"
        id="item"
        type="text"
        onChange={() => addItem(event)}
        value={item}
      />
      <button className="addButton" onClick={addTask}>Add</button>
      </div>
      <ol>
        {task.map((t, index) => (
          <li className="List" key={index}>
            {t}{" "}
            <span>
              {" "}
              <button className="removeButton" onClick={() => removeTask(index)}>Accomplished</button>{" "}
              <button className="upButton" onClick={() => moveUp(index)}>Move Up</button>{" "}
              <button className="downButton" onClick={() => moveDown(index)}>Move Down</button>{" "}
            </span>{" "}
          </li>
        ))}
      </ol>
    </>
  );
}

export default TodoList;
