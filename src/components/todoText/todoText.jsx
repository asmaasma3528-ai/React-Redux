
import { useState } from "react";
import { useDispatch } from "react-redux";

import "../todoText/todoText.css";
import { addTodo } from "../../redux/actions/todoActions"; 



export default function TodoText(){
     const [ todoText, setTodoText ] = useState("");

     const dispatch = useDispatch();

    function handleSubmit(e){
       e.preventDefault();

       dispatch(addTodo(todoText));

       setTodoText("");
    }

    return (
        <div className = "input-container">

        <form onSubmit = {handleSubmit}>
        <input 
        placeholder = "Text todo here..."
        type = "text"
        value = {todoText}
        onChange = {(e) => setTodoText(e.target.value)}
        required
        />
        <button type = "submit">Create Todo</button>  
        </form> 

        </div>
    )
}