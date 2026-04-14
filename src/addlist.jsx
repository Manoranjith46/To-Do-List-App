import style from "./addlist.module.css";
import { useEffect, useState } from "react";
import seedDatabase from "../Database/DB.json";

const TASKS_STORAGE_KEY = "todo-list-app.tasks";

function sanitizeTasks(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items
    .map((item) => ({
      id: String(item.id || createTaskId()),
      Task: String(item.Task || "").trim(),
      isCompleted: !!item.isCompleted,
    }))
    .filter((item) => item.Task !== "");
}

function readTasksFromStorage() {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) {
      // First run seed: initialize local storage with tasks from Database/DB.json.
      const seededTasks = sanitizeTasks(seedDatabase.tasks || []);
      writeTasksToStorage(seededTasks);
      return seededTasks;
    }

    const parsed = JSON.parse(raw);
    const tasks = sanitizeTasks(parsed);
    if (tasks.length === 0) {
      const seededTasks = sanitizeTasks(seedDatabase.tasks || []);
      writeTasksToStorage(seededTasks);
      return seededTasks;
    }

    return tasks;
  } catch (error) {
    console.error("Error reading tasks from storage:", error);
    const seededTasks = sanitizeTasks(seedDatabase.tasks || []);
    writeTasksToStorage(seededTasks);
    return seededTasks;
  }
}

function writeTasksToStorage(tasks) {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
}

function createTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}


function Add() {
  const [task, settask] = useState(() => readTasksFromStorage());
  const [completedTasks, setCompletedTasks] = useState(new Set());


// This Function is used to remove all non-alphanumeric characters and trim the task text
  function normalize(input) {
    if (typeof input !== 'string') {
      return '';
    }
    return input.toUpperCase().trim().replace(/[^\w\s]/g, '');
  }




// Function to handle adding a task Through the event object
  function HandleAddTask(event) {
    const inputField = document.querySelector(`.${style.input}`);
    const TaskText = inputField.value.trim();
    event.preventDefault();
    if (TaskText === "") {
      alert("Please enter a task");
      return;
    }
    if(task.some(t => normalize(t.Task)  === normalize(TaskText))){
      alert("Task already exists");
      return;
    }

    const nextTasks = [
      ...task,
      { id: createTaskId(), Task: TaskText, isCompleted: false },
    ];

    settask(nextTasks);
    writeTasksToStorage(nextTasks);
    inputField.value = "";
    inputField.focus();
  }

  // Function to handle delete Action
  function HandleDeleteTask(id) {
    const nextTasks = task.filter((t) => t.id !== id);
    settask(nextTasks);
    writeTasksToStorage(nextTasks);
  }


    function HandleCompleteTask(id) {
      const nextTasks = task.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
      );

      settask(nextTasks);
      writeTasksToStorage(nextTasks);
    }


  useEffect(() => {
    setCompletedTasks(new Set(task.filter((t) => t.isCompleted).map((t) => t.id)));
  }, [task]);

  // Map the tasks to list items
    let list = task.map((item) => {
      const completed = item.isCompleted || completedTasks.has(item.id);
      return (
    <tr className={style.items} key={item.id}>
      <td className={style.data}
        style={{
          textDecoration: completed ? "line-through" : "none",
          color: completed ? "blue" : "black"
        }}>
        {item.Task}
      </td>
      <td><p onClick={() => HandleCompleteTask(item.id)} className={style.done}>{item.isCompleted ? "Mark as InComplete" : "Mark as Completed"}</p></td>
      <td><p onClick={() => HandleDeleteTask(item.id)} className={style.rem}>Delete</p></td>
    </tr>
    )});

  // Render the component
  return (
    <div className={style.container}>
      <div className={style.box}>
        <h1>Add Your Tasks</h1>
        <input className={style.input} type="text" placeholder="Type Here" />
        <button onClick={HandleAddTask}  className={style.button} id="btnAdd" value={1}>
          Add
        </button>
      </div>
      <div className={style.task}>
        <h2 className={style.tasks}>Tasks</h2>
        <div className={style.tableWrapper}>
          <table className={style.table}>
            <thead>
              <tr className={style.tr}>
                <th className={style.ttask}>Task</th>
                <th className={style.tcom} >Completed</th>
                <th className={style.tact} >Action</th>
              </tr>
            </thead>
            <tbody>
              {list}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Add;