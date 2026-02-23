import { useEffect, useState } from "react";
import Home from "./components/Home";
import axios from "axios";
import "./App.css";

function App() {
  const [task, setTask] = useState([]);
  const [input, setInput] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/");
      setTask(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    try {
      if (!input.trim()) return;

      await axios.post("http://localhost:5000/add", {
        text: input,
      });

      setInput("");
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Toggle Read/Unread
  const toggleRead = async (id) => {
    try {
      await axios.put(`http://localhost:5000/update/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <Home />
      <h2 className="title">Todo App with Checkpoint</h2>

      <div className="inputBox">
        <input
          type="text"
          value={input}
          placeholder="Enter your Task..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="taskList">
  {task.map((t) => (
    <li key={t._id} className={t.contentRead ? "read" : "unread"}>
      <span>{t.text}</span>

      <div className="btnGroup">
        <button
          className="toggleBtn"
          onClick={() => toggleRead(t._id)}
        >
          {t.contentRead ? "Unread" : "Read"}
        </button>

        <button
          className="deleteBtn"
          onClick={() => deleteTask(t._id)}
        >
          Delete
        </button>
      </div>
    </li>
  ))}
</ul>
    </div>
  );
}

export default App;