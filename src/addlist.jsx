import style from "./addlist.module.css";
import { useEffect, useState } from "react";
import axios from "axios";


function Add() {
  const [task, settask] = useState([]);
  const [completedTasks, setCompletedTasks] = useState(new Set());
  const [refresh, setRefresh] = useState(false);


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

    // include explicit isCompleted so DB always has the field
    axios.post("http://localhost:5000/tasks", { Task: TaskText, isCompleted: false })
      .then(response => {
        console.log("Task added:", response.data);
        setRefresh(!refresh);
        inputField.value = "";
        inputField.focus();
      })
      .catch(error => {
        console.error("Error adding task:", error);
      });
  }

  // Function to handle delete Action
  function HandleDeleteTask(id) {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(response => {
        console.log("Task deleted:", response.data);
        // Only update local state after successful deletion
        settask(prev => prev.filter(t => t.id !== id));
        setRefresh(!refresh);
      })
      .catch(error => {
        console.error("Error deleting task:", error);
        // Don't update local state if deletion failed
      });
  }


    function HandleCompleteTask(id) {
      // determine current value from state (fallback to false)
      const current = task.find(t => t.id === id);
      const willComplete = !(current && current.isCompleted);

      axios.patch(`http://localhost:5000/tasks/${id}`, { isCompleted: willComplete })
        .then(response => {
          // update tasks array so UI reflects DB state
          settask(prev => prev.map(t => t.id === id ? { ...t, isCompleted: willComplete } : t));

          // update local completed set
          setCompletedTasks(prev => {
            const newSet = new Set(prev);
            if (willComplete) newSet.add(id);
            else newSet.delete(id);
            return newSet;
          });
        })
        .catch(error => {
          console.error("Error updating task completion:", error);
        });
    }


  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
      .then(response => {
        // ensure every task has explicit boolean isCompleted
        const tasks = response.data.map(t => ({ ...t, isCompleted: !!t.isCompleted }));
        settask(tasks);
        // initialize completedTasks from DB so UI remains correct after refresh
        setCompletedTasks(new Set(tasks.filter(t => t.isCompleted).map(t => t.id)));
      })
      .catch(error => {
        console.error("Error fetching tasks:", error);
      });
  }, [refresh]);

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