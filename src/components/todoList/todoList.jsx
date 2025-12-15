
import { useSelector, useDispatch } from "react-redux";

import "../todoList/todoList.css";
import { toggleTodo } from "../../redux/actions/todoActions";

export default function TodoList(){
  
    const todos = useSelector((state) => state.todoReducer.todos);
    const dispatch = useDispatch();

   return (
    <div className = "list-container">
    <ul>
        {todos.map((todo, index) => {
            return (
             <li key = {index}>

              <span style = {{color:"navy", fontSize:"20px", fontFamily:"fantasy"}}>{todo.text}</span>
              <span className = {todo.completed ? "completedTodo" : "pendingTodo"}>{todo.completed ? "Completed" : "Pending"}</span>

              <button className = "toggle-btn" onClick = {() => dispatch(toggleTodo(index))}>Toggle</button> 

            </li>
            )
})}
    </ul>
    </div>
   )
}