import { createSlice } from "@reduxjs/toolkit";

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
    extraReducers: (builder) => {
        builder.addCase("todos/add", (state) =>{
            state.message = "New todo added"
        })
    }
})

export const notificationReducer = notificationSlice.reducer;

export const resetNotification = notificationSlice.actions.reset;

export const notificationSelecter = (state) => state.notificationReducer.message;