import { useSelector, useDispatch } from "react-redux";
//import { deleteNotes } from "../../redux/actions/notesActions";

import { actions } from "../../redux/reducers/notesReducer.jsx";

import { noteState } from "../../redux/reducers/notesReducer.jsx";

export default function NotesList(){

   const dispatch = useDispatch();
   const notes = useSelector(noteState);

    return (
        <div>
          <ul>
            {notes.map((todo, index) => {return <li key = {index}>
                <p>{todo.createdAt && todo.createdAt.toLocaleDateString()}</p>
                <p>{todo.text}</p>
                <button onClick = {() => dispatch(actions.delete(index))}>Delete</button>
                </li>
})}
          </ul>
        </div>
    )
}