
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { notificationSelecter } from "../../redux/reducers/notificationReducer.jsx";

import "../todoText/todoText.css";
//import { addTodo } from "../../redux/actions/todoActions"; 

import { actions } from "../../redux/reducers/todoReducer.jsx";

import { resetNotification } from "../../redux/reducers/notificationReducer.jsx";

export default function TodoText(){
     const [ todoText, setTodoText ] = useState("");

     const dispatch = useDispatch();
     const message = useSelector(notificationSelecter);

     if(message){
        setTimeout(() => {
            dispatch(resetNotification())
        }, 2000);
     }

    function handleSubmit(e){
       e.preventDefault();

       dispatch(actions.add(todoText));

       setTodoText("");
    }

    return (
        <>
        {message && <div style = {{height:"2.5rem", width:"60rem", backgroundColor:"lightcoral", margin:"auto", textAlign:"center", fontSize:"2rem"}}
        >
           
            {message}
            </div>
        }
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
        </>
    )
}