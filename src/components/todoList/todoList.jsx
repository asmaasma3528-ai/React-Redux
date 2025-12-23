
import { useSelector, useDispatch } from "react-redux";

import "../todoList/todoList.css";
// import { toggleTodo } from "../../redux/actions/todoActions";
import { actions } from "../../redux/reducers/todoReducer.jsx";
import { todoState } from "../../redux/reducers/todoReducer.jsx";

import { useEffect } from "react";
import axios from "axios";

import { getInitialStateAsync } from "../../redux/reducers/todoReducer.jsx";

 export default function TodoList(){
  
    const todos = useSelector(todoState);
    const dispatch = useDispatch();

    useEffect(() => {
      dispatch(getInitialStateAsync());
      console.log(todos);
    //  fetch("http://localhost:4100/api/todos")
    //     .then(res => res.json())
    //     .then(parsedJson => {
    //         console.log(parsedJson);
    //     })

        //  axios("http://localhost:4100/api/todos")
        //       .then(res => {
        //         {
        //             console.log(res.data);
        //             dispatch(actions.addInitialState(res.data));
        //         }
        //       })
    }, [dispatch]);

   return (
    <div className = "list-container">
    <ul>
        {todos.map((todo, index) => {
            return (
             <li key = {index}>

              <span style = {{color:"navy", fontSize:"20px", fontFamily:"fantasy"}}>{todo.text}</span>
              <span className = {todo.completed ? "completedTodo" : "pendingTodo"}>{todo.completed ? "Completed" : "Pending"}</span>

              <button className = "toggle-btn" onClick =
              {
                () => dispatch(
                    actions.toggle(index))}>Toggle</button> 

            </li>
            )
})}
    </ul>
    </div>
   )
}