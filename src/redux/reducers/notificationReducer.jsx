import { createSlice } from "@reduxjs/toolkit";
import { actions } from "../reducers/todoReducer";

const initialState = {
    message:""
}

const notificationSlice = createSlice({
    name:"notification",
    initialState:initialState,
    reducers:{
       reset:(state, action) => {
        state.message=""
       }
    },
    // extraReducers: (builder) => {
    //     builder.addCase("todos/add", (state) =>{
    //         state.message = "New todo added"
    //     })
    // }
    extraReducers:(builder) =>{
        builder.addCase(actions.add, (state, action) => {
            state.message = "New todo added"
        })
    }
    // //map objects = [key]:value
    // extraReducers:{
    //     [actions.add]:(state, action) => {
    //         state.message = "New Todo created!!"
    //     }
    // }
})

export const notificationReducer = notificationSlice.reducer;

export const resetNotification = notificationSlice.actions.reset;

export const notificationSelecter = (state) => state.notificationReducer.message;