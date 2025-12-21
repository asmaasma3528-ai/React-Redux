//import { ADD_TODO, TOGGLE_TODO } from "../actions/todoActions";

import { createSlice } from "@reduxjs/toolkit";

const defaultState = {
    todos:[]
}

const createTodoSlice = createSlice({
    name:"todos",
    initialState:defaultState,
    reducers:
         {
            //getting the todos from api
        addInitialState:(state, action) => {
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