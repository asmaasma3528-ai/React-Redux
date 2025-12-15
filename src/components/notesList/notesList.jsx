import { useSelector, useDispatch } from "react-redux";
import { deleteNotes } from "../../redux/actions/notesActions";

export default function NotesList(){

   const dispatch = useDispatch();
   const notes = useSelector((state) => state.notesReducer.notes);

    return (
        <div>
          <ul>
            {notes.map((todo, index) => {return <li key = {index}>
                <p>{todo.createdAt && todo.createdAt.toLocaleDateString()}</p>
                <p>{todo.text}</p>
                <button onClick = {() => dispatch(deleteNotes(index))}>Delete</button>
                </li>
})}
          </ul>
        </div>
    )
}