import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
// import { addNotes } from "../../redux/actions/notesActions";

import { actions } from "../../redux/reducers/notesReducer.jsx";

import NotesList from "../notesList/notesList.jsx";
import "./notes.css";

export default function TodoNotes(){

  const dispatch = useDispatch();

  const [ notesText, setNotesText ] = useState("");

  function handleSubmit(e){
    e.preventDefault();
    dispatch(actions.add(notesText));
    setNotesText("");
  }

  return(
    <div>
        <form onSubmit = {handleSubmit} className = "text-container">
            <textarea 
             type = "text"
             placeholder = "Text the todo here..."
             value = {notesText}
             onChange = {(e) => setNotesText(e.target.value)}
            />

            <button type = "submit">Add Notes</button>
        </form>
        <NotesList />
    </div>
  )

}