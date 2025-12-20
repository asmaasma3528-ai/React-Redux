// import * as Redux from "redux";
// import { combineReducers } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import { todoReducer } from "./redux/reducers/todoReducer";
import { notesReducer } from "./redux/reducers/notesReducer";
import { notificationReducer } from "../src/redux/reducers/notificationReducer";
import { loggerMiddleware } from "../src/middlewares/loggerMiddleware";
// const output = combineReducers({
//    todoReducer,
//    notesReducer
// })

//export const storage = Redux.createStore(output);

export const storage = configureStore({
    reducer:{
      todoReducer,
      notesReducer,
      notificationReducer
    },
    middleware:(getDefaultMiddleware) => {
      return getDefaultMiddleware().concat(loggerMiddleware);
    }
})