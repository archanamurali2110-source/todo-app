import { useState, useEffect } from "react";

export default function TodoApp() {

  const [task, setTask] = useState("");
  const [todos, setTodos] = useState({});

  useEffect(() => {
    console.log("Todos updated:", todos);
  }, [todos]);


  // onChange
  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const addTodo = (e) => {
    e.preventDefault();

    if (task.trim() === "") return;

    const id = Date.now();

    // Save todo in OBJECT state
    setTodos({
      ...todos,
      [id]: {
        text: task,
        completed: false,
      },
    });

    // Clear input state
    setTask("");
  };

  // Mark task as finished
  const markCompleted = (id) => {
    setTodos({
      ...todos,
      [id]: {
        ...todos[id],
        completed: true,
      },
    });
  };

  return (
    <div style={{ padding: "30px", maxWidth: "450px" }}>
      <h2>React Todo App</h2>

      {/* FORM TO ADD TODO */}
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={task}
          onChange={handleChange}
          placeholder="Enter new task"
        />
        <button type="submit">Add</button>
      </form>

      {/* TODO LIST */}
      <ul>
        {Object.keys(todos).map((id) => (
          <li key={id} style={{ marginTop: "10px" }}>
            <span
              style={{
                textDecoration: todos[id].completed
                  ? "line-through"
                  : "none",
              }}
            >
              {todos[id].text}
            </span>

            {!todos[id].completed && (
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => markCompleted(id)}
              >
                Finish
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
