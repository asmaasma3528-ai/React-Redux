//import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";

import { createSlice } from "@reduxjs/toolkit";

const defaultState = {
    todos:[
        {
            "text":"Getting at 6 in the morning",
            "completed":true
        },
        {
            "text":"Taking Snoofy to walk",
            "completed":false
        },
        {
            "text":"Making a quick revision",
            "completed":false
        }
    ]
}

const createTodoSlice = createSlice({
    name:"todos",
    initialState:defaultState,
    reducers:{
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