import style from './Todo.module.css';
import Add from './addlist.jsx';



function TodoApp(props) {
    return (
        <>
            <div>
                <div className={style.header}>
                    <h1><img src="/src/assets/Taskbar.svg" width={40} height={40} /> To-Do List App</h1>
                    <p>Welcome to the To-Do List App! Here you can manage your tasks efficiently.</p>
                </div>
            </div>
            <Add />
        </>
    );
}

export default TodoApp;