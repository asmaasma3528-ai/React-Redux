import { useSelector, useDispatch } from "react-redux";
//import { deleteNotes } from "../../redux/actions/notesActions";

import { actions } from "../../redux/reducers/notesReducer.jsx";

import { noteState } from "../../redux/reducers/notesReducer.jsx";
import "./notesList.css";

export default function NotesList(){
   console.log("FULL STORE :", useSelector((state) => state));
   const dispatch = useDispatch();
   const notes = useSelector(noteState);

    return (
        <div id="list-container">
          <ul>
            {notes.map((todo, index) => {return <li key = {index}>
                <p>{todo.createdAt && new Date(todo.createdAt).toLocaleDateString()}</p>
                <p>{todo.text}</p>
                <button onClick = {() => dispatch(actions.remove(index))}>Delete</button>
                <hr />
                </li>
})}
          </ul>
        </div>
    )
}