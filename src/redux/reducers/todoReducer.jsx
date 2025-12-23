//import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";
import axios from "axios";

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const getInitialStateAsync = createAsyncThunk("todos/getAPIcalls", (arg, thunkAPI) => {
    axios("http://localhost:4100/api/todos")
        .then((res) => {
                console.log(res.data);
               return thunkAPI.dispatch(actions.setInitialState(res.data));  
        });
})

// export const getInitialStateAsync = createAsyncThunk(
//   "todos/getAPIcalls",
//   async (arg, thunkAPI) => {
//     try {
//       const res = await axios("http://localhost:4100/api/todos");
//       console.log(res.data);
//       thunkAPI.dispatch(actions.setInitialState(res.data));
//     } catch (error) {
//       console.error("Failed to fetch todos", error);
//     }
//   }
// );

const defaultState = {
    todos:[]
}

const createTodoSlice = createSlice({
    name:"todos",
    initialState:defaultState,
    reducers:
         {
            //getting the todos from api
         setInitialState:(state, action) => {
            console.log(action);
            state.todos = [...action.payload];
        },

        add:(state, action) => {
       state.todos.push({
        text:action.payload,
        completed:false
       })
    },

    toggle:(state, action) => {
       state.todos.map((todo, i) => {
        if(i === action.payload){
            todo.completed = !todo.completed;
        }
        return todo
       })
    }
    }
})

export const todoReducer = createTodoSlice.reducer;
export const actions = createTodoSlice.actions;

export const todoState = (state) => state.todoReducer.todos;

// export function todoReducer(state = defaultState, action){

//     switch(action.type){
//         case ADD_TODO:
//             return {
//                 ...state,
//                 todos:[
//                     ...state.todos,
//                     {
//                         text:action.text,
//                         completed:false
//                     }
//                 ]
//             }

//             case TOGGLE_TODO:
//                 return {
//                     ...state,
//                     todos:state.todos.map((todo, i) => {
//                         if(i == action.index){
//                             todo.completed = !todo.completed
//                         }
//                         return todo
//                     })
//                 }
//         default:
//             return state        
//     }
// }