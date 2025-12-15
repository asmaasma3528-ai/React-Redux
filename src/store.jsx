import * as Redux from "redux";
import { combineReducers } from "redux";

import { todoReducer } from "./redux/reducers/todoReducer";
import { notesReducer } from "./redux/reducers/notesReducer";

const output = combineReducers({
   todoReducer,
   notesReducer
})

export const storage = Redux.createStore(output);

